
const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function safeFetch(url, options = {}) {
  try {
    const res = await fetch(url, options);
    // If server returns non-2xx, try to parse JSON error
    if (!res.ok) {
      const text = await res.text().catch(() => null);
      throw new Error(`HTTP ${res.status} ${res.statusText} ${text || ""}`);
    }
    return await res.json();
  } catch (err) {
    
    console.error("API fetch error:", url, err);
    return null;
  }
}

export async function fetchWeather(city) {
  if (!city) return null;
  return await safeFetch(`${BASE}/weather?city=${encodeURIComponent(city)}`);
}

export async function fetchForecast(city) {
  if (!city) return [];
  const data = await safeFetch(`${BASE}/forecast?city=${encodeURIComponent(city)}`);
  return data || [];
}

export async function saveRecentSearch(city) {
  if (!city) return null;
  try {
   
    const res = await fetch(`${BASE}/recent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ city }),
    });
    if (!res.ok) {
      const t = await res.text().catch(() => "");
      console.warn("saveRecentSearch failed:", res.status, t);
      return null;
    }
    return await res.json().catch(() => null);
  } catch (err) {
    console.warn("saveRecentSearch network error:", err);
    return null;
  }
}

export async function getRecentSearches() {
  const data = await safeFetch(`${BASE}/recent`);
  
  if (!data) return [];
  
  return Array.isArray(data) ? data : (data.cities || []);
}

export async function deleteRecentSearch(city) {
  try {
    const res = await fetch(`${BASE}/recent/${encodeURIComponent(city)}`, { method: "DELETE" });
    if (!res.ok) {
      console.warn("deleteRecentSearch failed", res.status);
      return false;
    }
    return true;
  } catch (err) {
    console.warn("deleteRecentSearch error", err);
    return false;
  }
}
