import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

// Used at build time by scripts/prerender.js to put the page's real content
// into dist/index.html, so search engines see it without running JavaScript.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
