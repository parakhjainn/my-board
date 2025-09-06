import { io } from "socket.io-client";

const token = localStorage.getItem("myboard_user_token");

const socket = io("http://localhost:5222", {
  extraHeaders: token ? { Authorization: `Bearer ${token}` } : {}, // Only send if token exists
});

export default socket;
