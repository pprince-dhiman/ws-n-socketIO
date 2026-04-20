import express from "express";
import { Server } from "socket.io";
import http from "http";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
    console.log("A user connected");

    socket.on("message", (msg)=>{
        io.emit("new-msg", msg);
    });

    socket.on("disconnect", () => {
        console.log("A user disconnected");
    }); 
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});