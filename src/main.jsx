import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Details from "./Details.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

function Main() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<App darkMode={darkMode} setDarkMode={setDarkMode} />}
        />
        <Route
          path="/country/:name"
          element={<Details darkMode={darkMode} setDarkMode={setDarkMode}/>}
        />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Main />
  </StrictMode>
);