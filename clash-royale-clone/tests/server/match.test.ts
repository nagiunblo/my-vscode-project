import { Matchmaker } from '../../server/src/controllers/matchmaker';
import { Player } from '../../server/src/models/player';

describe('Matchmaker', () => {
    let matchmaker: Matchmaker;

    beforeEach(() => {
        matchmaker = new Matchmaker();
    });

    test('should add a player to the queue', () => {
        const player = new Player('Player1');
        matchmaker.addPlayer(player);
        expect(matchmaker.getQueueLength()).toBe(1);
    });

    test('should match two players', () => {
        const player1 = new Player('Player1');
        const player2 = new Player('Player2');
        matchmaker.addPlayer(player1);
        matchmaker.addPlayer(player2);
        const match = matchmaker.matchPlayers();
        expect(match).toEqual([player1, player2]);
    });

    test('should not match if there is only one player', () => {
        const player = new Player('Player1');
        matchmaker.addPlayer(player);
        const match = matchmaker.matchPlayers();
        expect(match).toBeNull();
    });

    test('should remove players from the queue after matching', () => {
        const player1 = new Player('Player1');
        const player2 = new Player('Player2');
        matchmaker.addPlayer(player1);
        matchmaker.addPlayer(player2);
        matchmaker.matchPlayers();
        expect(matchmaker.getQueueLength()).toBe(0);
    });
});