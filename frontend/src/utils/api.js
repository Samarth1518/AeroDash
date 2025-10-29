// frontend/src/utils/api.js
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function safeFetch(url, opts) {
  const res = await fetch(url, opts);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let msg = `HTTP ${res.status}`;
    try {
      const json = JSON.parse(text || "{}");
      msg = json.error || json.message || msg;
    } catch (e) {
      // not JSON
    }
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const fetchWeather = async (city) => {
  return safeFetch(`${API_URL}/weather?city=${encodeURIComponent(city)}`);
};

export const fetchForecast = async (city) => {
  return safeFetch(`${API_URL}/forecast?city=${encodeURIComponent(city)}`);
};

export const saveRecentSearch = async (city) => {
  return safeFetch(`${API_URL}/recent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ city }),
  });
};

export const getRecentSearches = async () => {
  return safeFetch(`${API_URL}/recent`);
};

export const deleteRecentSearch = async (city) => {
  return safeFetch(`${API_URL}/recent/${encodeURIComponent(city)}`, {
    method: "DELETE",
  });
};
