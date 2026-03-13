import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-solid-svg-icons";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <>
      <div
        className={
          darkMode
            ? "w-full h-25 font-bold bg-[hsl(209,23%,22%)] text-white flex p-4 justify-between lg:px-60 lg:text-2xl"
            : "w-full h-25 font-bold bg-white text-black flex p-4 justify-between lg:px-60 lg:text-2xl shadow-sm"
        }
      >
        <div className="flex items-center">Where in the world?</div>
        <button onClick={() => setDarkMode(!darkMode)}>
          <FontAwesomeIcon icon={faMoon} className={darkMode ? "text-white" : "text-black"} /> Dark Mode
        </button>
      </div>
    </>
  );
};

export default Navbar;
