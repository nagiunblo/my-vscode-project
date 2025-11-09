export class HUD {
    private playerStats: { health: number; elixir: number };
    private gameInfo: { time: number; score: number };

    constructor() {
        this.playerStats = { health: 100, elixir: 0 };
        this.gameInfo = { time: 0, score: 0 };
    }

    public updateStats(health: number, elixir: number): void {
        this.playerStats.health = health;
        this.playerStats.elixir = elixir;
        this.render();
    }

    public updateGameInfo(time: number, score: number): void {
        this.gameInfo.time = time;
        this.gameInfo.score = score;
        this.render();
    }

    private render(): void {
        // Logic to render the HUD on the screen
        console.log(`Health: ${this.playerStats.health}, Elixir: ${this.playerStats.elixir}`);
        console.log(`Time: ${this.gameInfo.time}, Score: ${this.gameInfo.score}`);
    }
}