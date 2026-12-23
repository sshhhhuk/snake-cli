import GameService from "./service/game-service.js";
import Snake from "./model/snake.js";

const FULL_GAME_TITLE = String.raw` ____              _           ____
/ ___| _ __   __ _| | _____   / ___| __ _ _ __ ___   ___
\___ \| '_ \ / _\ | |/ / _ \ | |  _ / _/ | '_ \ _ \ / _ \
 ___) | | | | (_| |   <  __/ | |_| | (_| | | | | | |  __/
|____/|_| |_|\__,_|_|\_\___|  \____|\__,_|_| |_| |_|\___|`;
const SHORT_GAME_TITLE = 'Snake Game';
const TITLE_FIELD_GAP = 1;
const ROWS = 10;
const COLUMNS = 20;
const GAME_INTERVAL_MS = 500;
const SNAKE_HEAD_SYMBOL = 'O';
const SNAKE_BODY_SYMBOL = 'o';
const FOOD_SYMBOL = '*';
const snake = new Snake([{ x: 10, y: 5 }, { x: 9, y: 5 }, { x: 8, y: 5 }], 'RIGHT');
const gameService = new GameService(ROWS, COLUMNS, snake);

process.stdin.setRawMode(true);

// Render initial state before the first game tick.
renderGame();
const intervalId = setInterval(function gameLoop() {
  gameService.updateGameState();
  if (gameService.isGameOver()) {
    endGame();
    return;
  }
  renderGame();
}, GAME_INTERVAL_MS);

function endGame() {
  process.stdout.write('GAME OVER!');
  clearInterval(intervalId);
}

function renderGame() {
  console.clear();
  const title = chooseTitle();
  const gameOffsetY = Math.floor((process.stdout.rows - (gameService.getFieldSize().height + title.split('\n').length + TITLE_FIELD_GAP)) / 2);
  process.stdout.cursorTo(0, gameOffsetY);
  renderTitle(title);
  process.stdout.write('\n'.repeat(TITLE_FIELD_GAP));
  renderField();
}

function renderTitle(title: string) {
  const titleLines = title.split('\n');
  const titleOffsetX = Math.floor((process.stdout.columns - getTitleWidth(title)) / 2);
  titleLines.forEach(function renderTitleLine(line) {
    process.stdout.cursorTo(titleOffsetX);
    process.stdout.write(`${line}\n`);
  });
}

function chooseTitle() {
  const fullTitleWidth = getTitleWidth(FULL_GAME_TITLE);
  if (process.stdout.columns >= fullTitleWidth) {
    return FULL_GAME_TITLE;
  } else {
    return SHORT_GAME_TITLE;
  }
}

function getTitleWidth(title: string) {
  const titleLines = title.split('\n');
  const lineLengths = titleLines.map(function getLineLength(line) {
    return line.length;
  });
  return Math.max(...lineLengths);
}

function renderField() {
  const field = gameService.getFieldSize();
  const head = gameService.getSnakeCoordinates()[0]!;
  const food = gameService.getFoodCoordinates();
  const fieldOffsetX = Math.floor((process.stdout.columns - field.width) / 2);
  for (let i = 0; i < field.height; i++) {
    process.stdout.cursorTo(fieldOffsetX);
    for (let j = 0; j < field.width; j++) {
      if (head.x === j && head.y === i) {
        process.stdout.write(SNAKE_HEAD_SYMBOL);
      } else if (gameService.isCellOccupiedBySnake(j, i)) {
        process.stdout.write(SNAKE_BODY_SYMBOL);
      } else if (food.x === j && food.y === i) {
        process.stdout.write(FOOD_SYMBOL);
      } else {
        process.stdout.write('.');
      }
    }
    process.stdout.write('\n');
  }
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

