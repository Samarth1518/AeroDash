// frontend/src/components/RecentSearches.jsx
import React from "react";
import { deleteRecentSearch } from "../utils/api";

export default function RecentSearches({ cities = [], onCityClick = () => {}, onRefresh = () => {} }) {
  const handleDelete = async (city) => {
    try {
      await deleteRecentSearch(city);
      if (onRefresh) await onRefresh(); // Refresh after deleting
    } catch (err) {
      console.error("Failed to delete recent search:", err);
    }
  };

  const handleRefresh = async () => {
    try {
      if (onRefresh) await onRefresh();
    } catch (err) {
      console.error("Failed to refresh recent searches:", err);
    }
  };

  return (
    <div className="mb-8">
      <div className="bg-white/6 p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Recent Searches</h3>
          <button
            onClick={handleRefresh}
            className="bg-rose-500 hover:bg-rose-600 px-3 py-1 rounded text-white text-sm transition-colors"
          >
            Refresh
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          {cities.length === 0 ? (
            <div className="text-white/60">No recent searches</div>
          ) : (
            cities.map((c, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-white/6 px-3 py-2 rounded-lg">
                <button
                  onClick={() => onCityClick(c.city || c)}
                  className="text-white/90 hover:text-white transition-colors"
                >
                  {c.city || c}
                </button>
                <button
                  onClick={() => handleDelete(c.city || c)}
                  className="text-xs text-rose-200 ml-2 px-2 py-1 rounded bg-rose-600/20 hover:bg-rose-600/40 transition-colors"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
