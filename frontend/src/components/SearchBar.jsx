// frontend/src/components/SearchBar.jsx
import { useState } from "react";

export default function SearchBar({ onSearch, loading }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typeof onSearch !== "function") {
      console.error("SearchBar: onSearch prop is not a function", onSearch);
      return;
    }
    const trimmed = String(value || "").trim();
    if (!trimmed) return;
    onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-4 justify-center mb-6">
      <input
        type="text"
        placeholder="Enter city name (e.g., London, New York, Tokyo)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-3/4 p-4 rounded-lg bg-white/10 text-white placeholder:text-white/60 outline-none"
      />
      <button
        type="submit"
        className="px-5 py-3 rounded-lg bg-indigo-400 text-white font-medium disabled:opacity-60"
        disabled={loading}
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}
