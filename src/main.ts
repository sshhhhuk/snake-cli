import GameService from "./service/game-service.js";
import Snake from "./model/snake.js";
import Renderer from "./cli/renderer.js";
import InputHandler from "./cli/input-handler.js";

const ROWS = 10;
const COLUMNS = 20;
const GAME_INTERVAL_MS = 500;
const snake = new Snake([{ x: 10, y: 5 }, { x: 9, y: 5 }, { x: 8, y: 5 }], 'RIGHT');
const gameService = new GameService(ROWS, COLUMNS, snake);
const renderer = new Renderer(gameService);
const inputHandler = new InputHandler(gameService, quitGame);

inputHandler.startListening();

// Render initial state before the first game tick.
renderer.renderGame();
const intervalId = setInterval(function gameLoop() {
  gameService.updateGameState();
  if (gameService.getGameState() === 'GAME_OVER') {
    endGame();
    return;
  }
  renderer.renderGame();
}, GAME_INTERVAL_MS);

function endGame() {
  renderer.displayGameOverMessage();
  clearInterval(intervalId);
}

function quitGame() {
  clearInterval(intervalId);
}

