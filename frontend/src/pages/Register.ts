import { createElement, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type ApiResult = {
  message?: string;
  detail?: string;
  username?: string[];
  password?: string[];
  non_field_errors?: string[];
};

type RegisterProps = {
  onLoginClick: () => void;
};

export default function Register({ onLoginClick }: RegisterProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setMessage("The passwords do not match.");
      return;
    }

    setMessage("Creating account...");

    try {
      const response = await fetch(`${API_BASE_URL}/api/register/`, {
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

      setMessage("Account created. You can now log in.");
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
      createElement("h1", null, "Create account"),

      createElement("label", { htmlFor: "username" }, "Username"),
      createElement("input", {
        id: "username",
        value: username,
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          setUsername(event.currentTarget.value),
      }),

      createElement("label", { htmlFor: "password" }, "Password"),
      createElement("input", {
        id: "password",
        type: "password",
        value: password,
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          setPassword(event.currentTarget.value),
      }),

      createElement(
        "label",
        { htmlFor: "confirm-password" },
        "Confirm password",
      ),
      createElement("input", {
        id: "confirm-password",
        type: "password",
        value: confirmPassword,
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          setConfirmPassword(event.currentTarget.value),
      }),

      createElement("button", { type: "submit" }, "Register"),
      createElement("p", { className: "message" }, message),
      createElement(
        "p",
        { className: "switch-link" },
        "Already have an account? ",
        createElement(
          "button",
          { type: "button", onClick: onLoginClick },
          "Log in",
        ),
      ),
    ),
  );
}
