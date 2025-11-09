import WebSocket from 'ws';

class SocketManager {
    private wss: WebSocket.Server;
    private clients: Set<WebSocket>;

    constructor(port: number) {
        this.wss = new WebSocket.Server({ port });
        this.clients = new Set();

        this.wss.on('connection', (ws: WebSocket) => {
            this.clients.add(ws);
            console.log('New client connected');

            ws.on('message', (message: string) => {
                this.handleMessage(ws, message);
            });

            ws.on('close', () => {
                this.clients.delete(ws);
                console.log('Client disconnected');
            });
        });

        console.log(`WebSocket server is running on ws://localhost:${port}`);
    }

    private handleMessage(ws: WebSocket, message: string) {
        console.log(`Received message: ${message}`);
        // Handle incoming messages and broadcast to other clients if necessary
        this.broadcast(message);
    }

    private broadcast(message: string) {
        this.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    }
}

export default SocketManager;