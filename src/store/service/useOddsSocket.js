import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { store } from "../store";
import { eventDerailApi } from "./eventDetailServices";

export function useOddsSocket(eventId) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (!eventId || !import.meta.env.VITE_ODDS_SOCKET_URL) return;
    const socket = io(import.meta.env.VITE_ODDS_SOCKET_URL, { transports: ["polling", "websocket"] });
    const put = (data) => store.dispatch(eventDerailApi.util.upsertQueryData("eventDetail", eventId, data));
    socket.on("connect", () => socket.emit("subscribe:event", eventId, (ack) => {
      if (ack?.status === "ok" && ack.snapshot) { put(ack.snapshot); setLive(true); }
    }));
    socket.on("disconnect", () => setLive(false));
    socket.on("connect_error", () => setLive(false));
    socket.on("tick", (message) => { if (String(message?.eventId) === String(eventId) && message.data) put(message.data); });
    return () => { socket.disconnect(); setLive(false); };
  }, [eventId]);
  return live;
}
