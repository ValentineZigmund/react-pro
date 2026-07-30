import { useEffect, useRef } from "react";

export const WebSocketLogger = () => {
  const webSocketRef = useRef<WebSocket>(null);

  useEffect(() => {
    webSocketRef.current = new WebSocket('ws://localhost:8080');

    webSocketRef.current.addEventListener('message', (event) => {
      console.log('Сообщение от сервера:', event.data);
    });

    return () => webSocketRef.current?.close();
  }, [])
}