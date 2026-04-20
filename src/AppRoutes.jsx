import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";
import App from "./App.jsx";
import Details from "./Details.jsx";

function AppRoutes() {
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
          element={<Details darkMode={darkMode} setDarkMode={setDarkMode} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
