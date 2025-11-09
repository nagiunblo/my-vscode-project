import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import matchmaker from './controllers/matchmaker';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Middleware setup
app.use(express.json());
app.use(express.static('public'));

// Socket.io setup
io.on('connection', (socket) => {
    console.log('A user connected');

    // Matchmaking logic
    matchmaker(socket);

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});