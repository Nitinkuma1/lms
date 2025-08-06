import React, { useState, useEffect, useRef } from "react";
import { Sun, Moon } from "react-feather";

const Darkmode = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "system");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      root.classList.toggle("dark", prefersDark);
    } else {
      root.classList.toggle("dark", theme === "dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    setDropdownOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="relative flex items-center justify-center w-10 h-10 border border-gray-300 rounded-full"
        aria-label="Toggle theme"
      >
        <Sun
          className={`h-6 w-6 transition-all ${
            theme === "dark" ? "scale-0" : "scale-100"
          }`}
        />
        <Moon
          className={`absolute h-6 w-6 transition-all ${
            theme === "light" ? "scale-0" : "scale-100"
          }`}
        />
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
          <button
            onClick={() => changeTheme("light")}
            className="block w-full px-4 py-2 text-sm text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            Light
          </button>
          <button
            onClick={() => changeTheme("dark")}
            className="block w-full px-4 py-2 text-sm text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            Dark
          </button>
          <button
            onClick={() => changeTheme("system")}
            className="block w-full px-4 py-2 text-sm text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            System
          </button>
        </div>
      )}
    </div>
  );
};

export default Darkmode;
