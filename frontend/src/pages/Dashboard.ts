import { createElement } from "react";

export default function Dashboard() {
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