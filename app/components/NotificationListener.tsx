"use client";
import { useEffect } from "react";

export default function NotificationListener() {

  useEffect(() => {
    const eventSource = new EventSource(
      "http://localhost:3001/notification/stream"
    );

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("Notification:", data);
    };

    eventSource.onerror = (err) => {
      console.error("SSE error", err);
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return <div>Listening notifications...</div>;
}