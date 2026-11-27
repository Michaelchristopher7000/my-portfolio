import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/geist";
import "./index.css";
import App from "./App.jsx";
import { Analytics } from "@vercel/analytics/react";

let saved = null;
try {
  saved = localStorage.getItem("theme");
} catch {}
const dark = saved
  ? saved === "dark"
  : window.matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.classList.toggle("dark", dark);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Analytics />
    </BrowserRouter>
  </StrictMode>,
);
