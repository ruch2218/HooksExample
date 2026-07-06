import { useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col justify-center items-center ${
        dark ? "bg-gray-900 text-white" : "bg-blue-300 text-black"
      }`}
    >
      <h1 className="text-3xl font-bold mb-6">
        {dark ? "Dark Mode" : "Light Mode"}
      </h1>

      <button
        onClick={() => setDark(!dark)}
        className="bg-pink-500 text-white px-4 py-2 rounded"
      >
        {dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>
  );
}

export default ThemeToggle;