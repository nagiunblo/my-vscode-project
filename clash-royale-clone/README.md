# Clash Royale Clone

## Overview
Clash Royale Clone is a real-time multiplayer strategy game inspired by Clash Royale. Players collect and upgrade cards featuring troops, spells, and defenses, and then use them to battle against other players in real-time.

## Project Structure
The project is divided into three main parts: client, server, and shared code. 

- **Client**: The front-end application where players interact with the game.
- **Server**: The back-end application that handles game logic, matchmaking, and real-time communication.
- **Shared**: Contains shared types and interfaces used by both the client and server.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd clash-royale-clone
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd server
   npm install
   ```

### Running the Project
To start the client and server applications, run the following command in the root directory:
```
./scripts/start.sh
```

### Game Mechanics
- Players can collect and upgrade cards.
- Each player builds a deck of cards to use in battles.
- Battles are real-time and occur in a 1v1 format.
- Players can earn trophies and rewards based on their performance.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for details.