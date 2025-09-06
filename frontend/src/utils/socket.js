import { io } from "socket.io-client";

const token = localStorage.getItem("myboard_user_token");

const socket = io("https://my-board-uhfy.onrender.com", {
  extraHeaders: token ? { Authorization: `Bearer ${token}` } : {}, // Only send if token exists
});

export default socket;
