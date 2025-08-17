const http = require('http');
const express = require('express');
const path = require('path');
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on("connection", (socket) =>{
   socket.on("chat-message", (msg) => {
       console.log("Message received: ", msg);
       io.emit("chat-message", msg);
   }
)});

app.use(express.static(path.resolve("./public")));

app.get("/", (req, res) => {
    return res.sendFile(path.resolve("./public/index.html"));
});

server.listen(6969,()=>{
    console.log('Server is running on port 6969');
})