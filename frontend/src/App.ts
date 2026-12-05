import { createElement } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const navigate = useNavigate();

  return createElement(
    Routes,
    null,
    createElement(Route, {
      path: "/",
      element: createElement(Navigate, { to: "/login", replace: true }),
    }),
    createElement(Route, {
      path: "/login",
      element: createElement(Login, {
        onLoginSuccess: () => navigate("/dashboard"),
        onRegisterClick: () => navigate("/register"),
      }),
    }),
    createElement(Route, {
      path: "/register",
      element: createElement(Register, {
        onLoginClick: () => navigate("/login"),
      }),
    }),
    createElement(Route, {
      path: "/dashboard",
      element: createElement(Dashboard),
    }),
  );
}