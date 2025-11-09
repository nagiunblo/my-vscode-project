export interface Card {
    id: string;
    name: string;
    damage: number;
    cost: number;
    type: 'attack' | 'defense' | 'spell';
}

export interface Player {
    id: string;
    username: string;
    health: number;
    elixir: number;
    cards: Card[];
}

export interface GameState {
    players: Player[];
    currentTurn: number;
    elapsedTime: number;
}

export interface HUDInfo {
    playerHealth: number;
    playerElixir: number;
    opponentHealth: number;
    opponentElixir: number;
}