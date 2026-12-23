import GameService from "./service/game-service.js";
import Snake from "./model/snake.js";
import Renderer from "./cli/renderer.js";

const ROWS = 10;
const COLUMNS = 20;
const GAME_INTERVAL_MS = 500;
const snake = new Snake([{ x: 10, y: 5 }, { x: 9, y: 5 }, { x: 8, y: 5 }], 'RIGHT');
const gameService = new GameService(ROWS, COLUMNS, snake);
const renderer = new Renderer(gameService);

process.stdin.setRawMode(true);

// Render initial state before the first game tick.
renderer.renderGame();
const intervalId = setInterval(function gameLoop() {
  gameService.updateGameState();
  if (gameService.isGameOver()) {
    endGame();
    return;
  }
  renderer.renderGame();
}, GAME_INTERVAL_MS);

function endGame() {
  renderer.displayGameOverMessage();
  clearInterval(intervalId);
}

process.stdin.on('data', function handleInput(data) {
  const input = data.toString();
  switch (input) {
    case 'w':
      gameService.setSnakeDirection('UP');
      break;
    case 'a':
      gameService.setSnakeDirection('LEFT');
      break;
    case 's':
      gameService.setSnakeDirection('DOWN');
      break;
    case 'd':
      gameService.setSnakeDirection('RIGHT');
      break;
    case 'q':
      process.exit(0);
  }
});

