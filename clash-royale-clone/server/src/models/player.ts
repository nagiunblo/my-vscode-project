export class Player {
    username: string;
    health: number;
    elixir: number;
    cards: string[];

    constructor(username: string) {
        this.username = username;
        this.health = 1000; // Default health
        this.elixir = 100; // Default elixir
        this.cards = []; // Player's cards
    }

    addCard(card: string) {
        this.cards.push(card);
    }

    removeCard(card: string) {
        this.cards = this.cards.filter(c => c !== card);
    }

    updateHealth(amount: number) {
        this.health += amount;
        if (this.health < 0) {
            this.health = 0; // Prevent negative health
        }
    }

    useElixir(amount: number) {
        this.elixir -= amount;
        if (this.elixir < 0) {
            this.elixir = 0; // Prevent negative elixir
        }
    }
}