import { BattleScene } from '../../client/src/scenes/BattleScene';
import { Card } from '../../client/src/entities/Card';

describe('BattleScene', () => {
    let battleScene: BattleScene;

    beforeEach(() => {
        battleScene = new BattleScene();
    });

    test('should initialize with default values', () => {
        expect(battleScene).toBeDefined();
        expect(battleScene.cards).toHaveLength(0);
    });

    test('should add a card to the battle', () => {
        const card = new Card('Knight', 5, 3);
        battleScene.addCard(card);
        expect(battleScene.cards).toContain(card);
    });

    test('should remove a card from the battle', () => {
        const card = new Card('Archer', 3, 2);
        battleScene.addCard(card);
        battleScene.removeCard(card);
        expect(battleScene.cards).not.toContain(card);
    });

    test('should update the battle state', () => {
        const card1 = new Card('Knight', 5, 3);
        const card2 = new Card('Archer', 3, 2);
        battleScene.addCard(card1);
        battleScene.addCard(card2);
        battleScene.update();
        expect(battleScene.state).toBe('ongoing');
    });
});