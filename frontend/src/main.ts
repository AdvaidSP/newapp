import { StrictMode, createElement } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Could not find the root element.");
}

createRoot(rootElement).render(
  createElement(
    StrictMode,
    null,
    createElement(BrowserRouter, null, createElement(App)),
  ),
);
