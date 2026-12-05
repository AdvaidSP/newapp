import { createElement, useState } from "react";
import type { ChangeEvent, FormEvent, MouseEvent } from "react";

type ApiResult = {
  token?: string;
  message?: string;
  detail?: string;
  username?: string[];
  password?: string[];
  non_field_errors?: string[];
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type LoginProps = {
  onLoginSuccess: () => void;
  onRegisterClick: () => void;
};

export default function Login({ onLoginSuccess, onRegisterClick }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Signing in...");

    try {
      const response = await fetch(`${API_BASE_URL}/api/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const result: ApiResult = await response.json();

      if (!response.ok) {
        throw new Error(
          result.username?.[0] ??
            result.password?.[0] ??
            result.non_field_errors?.[0] ??
            result.detail ??
            result.message ??
            "Something went wrong.",
        );
      }

      if (!result.token) {
        throw new Error("Login response did not include a token.");
      }

      onLoginSuccess();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Request failed.");
    }
  }

  return createElement(
    "main",
    { className: "page" },
    createElement(
      "form",
      { className: "login-card", onSubmit: handleSubmit },
      createElement("h1", null, "Sign in"),
      createElement("p", null, "Enter username and password."),
      createElement(
        "div",
        { className: "field" },
        createElement("label", { htmlFor: "username" }, "Username"),
        createElement("input", {
          id: "username",
          autoComplete: "username",
          required: true,
          value: username,
          onChange: (event: ChangeEvent<HTMLInputElement>) =>
            setUsername(event.currentTarget.value),
        }),
      ),
      createElement(
        "div",
        { className: "field" },
        createElement("label", { htmlFor: "password" }, "Password"),
        createElement("input", {
          id: "password",
          type: "password",
          autoComplete: "current-password",
          required: true,
          value: password,
          onChange: (event: ChangeEvent<HTMLInputElement>) =>
            setPassword(event.currentTarget.value),
        }),
      ),
      createElement("button", { type: "submit" }, "Log in"),
      createElement(
        "p",
        { className: "message", role: "status", "aria-live": "polite" },
        message,
      ),
      createElement(
        "p",
        { className: "switch-link" },
        "Don't have an account? ",
        createElement(
          "a",
          {
            href: "#register",
            onClick: (event: MouseEvent<HTMLAnchorElement>) => {
              event.preventDefault();
              onRegisterClick();
            },
          },
          "Register",
        ),
      ),
    ),
  );
}
