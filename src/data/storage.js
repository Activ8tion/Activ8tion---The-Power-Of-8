const KEY = "activ8tion_tracker_v1";

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function saveData(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Storage unavailable", e);
  }
}

export function clearData() {
  localStorage.removeItem(KEY);
}
