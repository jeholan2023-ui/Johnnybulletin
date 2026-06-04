import { useState, useCallback } from "react";

const KEY = "bulletin_history";
const MAX = 20;

function load() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function useHistory() {
  const [history, setHistory] = useState(load);

  const addEntry = useCallback((entry) => {
    setHistory((prev) => {
      const next = [{ ...entry, id: Date.now() }, ...prev].slice(0, MAX);
      sessionStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    sessionStorage.removeItem(KEY);
    setHistory([]);
  }, []);

  return { history, addEntry, clearHistory };
}
