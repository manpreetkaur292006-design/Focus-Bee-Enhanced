import { useEffect } from "react";
import { io } from "socket.io-client";
import { API_URL, getAccessToken } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

// Keeps one Socket.IO connection open while logged in.
// "stats:updated" makes pages reload their data. Achievements show as a toast.
export default function LiveEvents() {
  const { user } = useAuth();
  const toast = useToast();
  const userId = user ? user.id : null;

  useEffect(() => {
    if (!userId) return undefined;

    const socket = io(API_URL, {
      auth: (cb) => cb({ token: getAccessToken() }),
    });

    socket.on("stats:updated", () => window.dispatchEvent(new Event("fb:stats-updated")));
    socket.on("achievement:unlocked", (a) =>
      toast(`${a.icon} Achievement unlocked: ${a.label}`, "success")
    );

    return () => socket.disconnect();
  }, [userId, toast]);

  return null;
}
