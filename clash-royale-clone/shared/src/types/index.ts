export type CardType = 'attack' | 'defense' | 'spell';

export interface Card {
    id: string;
    name: string;
    type: CardType;
    damage: number;
    cost: number;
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
    winner?: Player;
}

export interface Match {
    id: string;
    player1: Player;
    player2: Player;
    state: GameState;
}