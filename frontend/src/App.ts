import { createElement, useState } from "react";
import type { ChangeEvent, FormEvent, MouseEvent } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type Page = "login" | "register" | "dashboard";

type ApiResult = {
  token?: string;
  message?: string;
  detail?: string;
  username?: string[];
  password?: string[];
  non_field_errors?: string[];
};

export default function App() {
  const [page, setPage] = useState<Page>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const isRegisterPage = page === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isRegisterPage && password !== confirmPassword) {
      setMessage("The passwords do not match.");
      return;
    }

    setMessage(isRegisterPage ? "Creating account..." : "Signing in...");

    try {
      const endpoint = isRegisterPage ? "register/" : "login/";
      const response = await fetch(
        `${API_BASE_URL}/api/${endpoint}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        },
      );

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

      if (isRegisterPage) {
        setPage("login");
        setPassword("");
        setConfirmPassword("");
        setMessage("Account created. You can now log in.");
        return;
      }

      if (!result.token) {
        throw new Error("Login response did not include a token.");
      }

      setPage("dashboard");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Request failed.");
    }
  }

  function showPage(nextPage: Page) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setPage(nextPage);
      setMessage("");
    };
  }

  if (page === "dashboard") {
  return createElement(
    "main",
    { className: "page" },
    createElement(
      "section",
      { className: "login-card" },
      createElement("h1", null, "Welcome to dashboard"),
    ),
  );
}

  return createElement(
    "main",
    { className: "page" },
    createElement(
      "form",
      { className: "login-card", onSubmit: handleSubmit },
      createElement("h1", null, isRegisterPage ? "Create account" : "Sign in"),
      createElement(
        "p",
        null,
        isRegisterPage
          ? "Create an account to get started."
          : "Enter your username and password.",
      ),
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
          autoComplete: isRegisterPage ? "new-password" : "current-password",
          minLength: isRegisterPage ? 8 : undefined,
          required: true,
          value: password,
          onChange: (event: ChangeEvent<HTMLInputElement>) =>
            setPassword(event.currentTarget.value),
        }),
      ),
      isRegisterPage
        ? createElement(
            "div",
            { className: "field" },
            createElement(
              "label",
              { htmlFor: "confirm-password" },
              "Confirm password",
            ),
            createElement("input", {
              id: "confirm-password",
              type: "password",
              autoComplete: "new-password",
              minLength: 8,
              required: true,
              value: confirmPassword,
              onChange: (event: ChangeEvent<HTMLInputElement>) =>
                setConfirmPassword(event.currentTarget.value),
            }),
          )
        : null,
      createElement(
        "button",
        { type: "submit" },
        isRegisterPage ? "Register" : "Log in",
      ),
      createElement(
        "p",
        { className: "message", role: "status", "aria-live": "polite" },
        message,
      ),
      createElement(
        "p",
        { className: "switch-link" },
        isRegisterPage ? "Already have an account? " : "Don't have an account? ",
        createElement(
          "a",
          {
            href: isRegisterPage ? "#login" : "#register",
            onClick: showPage(isRegisterPage ? "login" : "register"),
          },
          isRegisterPage ? "Log in" : "Register",
        ),
      ),
    ),
  );
}