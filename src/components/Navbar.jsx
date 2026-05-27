import {
  FaMoon,
  FaSun,
} from "react-icons/fa";

import { useState } from "react";

export default function Navbar() {

  const [darkMode, setDarkMode] =
    useState(false);

  return (

    <nav className="flex justify-between items-center p-6 border-b bg-white shadow-sm">

      <div className="flex items-center gap-4">

        <img
          src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
          alt="Pixora"
          className="w-12 h-12"
        />

        <div>

          <h1 className="text-4xl font-black">
            Pixora
          </h1>

          <p className="text-sm opacity-70">
            Herramientas inteligentes 🚀
          </p>

        </div>

      </div>

      <button
        onClick={() =>
          setDarkMode(!darkMode)
        }
        className="bg-black text-white px-5 py-3 rounded-2xl"
      >

        {
          darkMode
            ? <FaSun />
            : <FaMoon />
        }

      </button>

    </nav>

  );

}