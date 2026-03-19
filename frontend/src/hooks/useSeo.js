import { useEffect } from "react";
import { useSession } from "./SessionContext";

export function useSeo(title, description) {
  const { trackActivity } = useSession();

  useEffect(() => {
    document.title = `${title} | QuickDevToolsHub`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
    
    // Track activity in guest session
    trackActivity(title);
  }, [title, description, trackActivity]);
}
