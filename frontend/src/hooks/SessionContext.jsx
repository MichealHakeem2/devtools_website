import { createContext, useContext, useEffect, useState, useCallback } from "react";

const SessionContext = createContext();

export function SessionProvider({ children }) {
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSession = useCallback(async () => {
    try {
      // Prioritize local cache for instant UI
      const cached = localStorage.getItem("guest_session_cache");
      if (cached) setGuest(JSON.parse(cached));

      const API_URL = import.meta.env.VITE_API_URL || "";
      const res = await fetch(`${API_URL}/api/guest/me`);
      if (res.ok) {
        const data = await res.json();
        setGuest(data);
        localStorage.setItem("guest_session_cache", JSON.stringify(data));
      }
    } catch {
      console.warn("Backend session unavailable. Running in offline/local guest mode.");
      // Use functional updater to avoid dependency on 'guest'
      setGuest(prev => prev || { ip: "LOCAL_USER", lastToolUsed: localStorage.getItem("last_tool_local") || "Home" });
    } finally {
      setLoading(false);
    }
  }, []); // No dependencies needed for initial fetch

  const trackActivity = useCallback(async (toolName) => {
    // 1. Always update local storage first
    localStorage.setItem("last_tool_local", toolName);
    setGuest(prev => prev ? { ...prev, lastToolUsed: toolName } : { ip: "LOCAL_USER", lastToolUsed: toolName });

    // 2. Report to backend if possible
    try {
      const API_URL = import.meta.env.VITE_API_URL || "";
      await fetch(`${API_URL}/api/guest/activity`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolName }),
      });
    } catch {
      // Silently fail if backend is down
    }
  }, []);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  return (
    <SessionContext.Provider value={{ guest, loading, trackActivity }}>
      {children}
    </SessionContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSession = () => useContext(SessionContext);
