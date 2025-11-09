export class Card {
    name: string;
    damage: number;
    cost: number;

    constructor(name: string, damage: number, cost: number) {
        this.name = name;
        this.damage = damage;
        this.cost = cost;
    }

    attack(): number {
        return this.damage;
    }

    getCost(): number {
        return this.cost;
    }
}