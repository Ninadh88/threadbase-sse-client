
import { useEffect } from "react";
import { EventSourcePolyfill } from "event-source-polyfill";
import { useAuth } from "../auth/AuthContext.jsx";

export function useSSE(url, onMessage) {
  const { user, token } = useAuth();

  useEffect(() => {
    if (!user || !token) return;

    const source = new EventSourcePolyfill(url, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    source.onmessage = (event) => {
      try {
        onMessage(JSON.parse(event.data));
      } catch (error) {
        console.error("Failed to parse SSE message:", error);
      }
    };

    source.onerror = (error) => {
      console.error("SSE connection error:", error);
    };

    return () => source.close();
  }, [url, user, token, onMessage]);
}
