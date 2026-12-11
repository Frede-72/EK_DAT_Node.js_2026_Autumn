import express from 'express';

const app = express();

app.use(express.static("public"));

import http from 'http';

const server = http.createServer(app);

import { Server } from 'socket.io';

const io = new Server(server);

io.on("connection", (socket) => {
    console.log("A socket connected", socket.id);

    socket.on("client-send-color", (data) => {

        // update ALL sockets
        io.emit("server-send-color", data);

        // update all OTHER sockets
        // socket.broadcast.emit("server-send-color", data);

        // updates ONLY socket itself
        // socket.emit("server-send-color", data)
    });
});

const PORT = process.env.PORT ?? 8080;

server.listen(PORT, () => {
    console.log("Server running on port:", PORT);
});