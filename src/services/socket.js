import { io } from "socket.io-client";

// Use the same base URL as your backend API, or a dedicated WebSocket URL if different.
const SOCKET_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const socket = io(SOCKET_URL, {
  autoConnect: false, // We will connect manually when the user is authenticated.
});

export default socket;
