import Snake from "./model/snake.js";
import type { Coordinates } from "./model/coordinates.js"

process.stdin.setRawMode(true);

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
const head = snake.getHeadCoordinates();
let food: Coordinates = generateFoodCoordinates();

// Render initial state before the first game tick.
renderGame();
const intervalId = setInterval(function gameLoop() {
  const previousTail = { ...snake.getTailCoordinates() }
  snake.move()
  if (isFoodEaten()) {
    snake.grow(previousTail);
    food = generateFoodCoordinates();
  }
  if (snake.selfCollision() || checkWallCollision()) {
    endGame();
    return;
  }
  renderGame();
}, GAME_INTERVAL_MS);

function endGame() {
  process.stdout.write('GAME OVER!');
  clearInterval(intervalId);
}

function checkWallCollision() {
  return head.x < 0 || head.y < 0 || head.x >= COLUMNS || head.y >= ROWS;
}

function isFoodEaten() {
  return head.x === food.x && head.y === food.y
}

function renderGame() {
  console.clear();
  const title = chooseTitle();
  const gameOffsetY = Math.floor((process.stdout.rows - (ROWS + title.split('\n').length + TITLE_FIELD_GAP)) / 2);
  process.stdout.cursorTo(0, gameOffsetY);
  renderTitle(title);
  process.stdout.write('\n'.repeat(TITLE_FIELD_GAP));
  renderField();
}

function generateFoodCoordinates(): Coordinates {
  let foodX;
  let foodY;
  do {
    foodX = Math.floor(Math.random() * COLUMNS);
    foodY = Math.floor(Math.random() * ROWS);
  } while (isCellOccupiedBySnake(foodX, foodY))
  return { x: foodX, y: foodY };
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
  const fieldOffsetX = Math.floor((process.stdout.columns - COLUMNS) / 2);
  for (let i = 0; i < ROWS; i++) {
    process.stdout.cursorTo(fieldOffsetX);
    for (let j = 0; j < COLUMNS; j++) {
      if (head.x === j && head.y === i) {
        process.stdout.write(SNAKE_HEAD_SYMBOL);
      } else if (isCellOccupiedBySnake(j, i)) {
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

function isCellOccupiedBySnake(x: number, y: number) {
  return snake.getCoordinates().some((coordinates) => coordinates.x === x && coordinates.y === y);
}


process.stdin.on('data', function handleInput(data) {
  const input = data.toString();
  switch (input) {
    case 'w':
      snake.safeTurn('UP');
      break;
    case 'a':
      snake.safeTurn('LEFT');
      break;
    case 's':
      snake.safeTurn('DOWN');
      break;
    case 'd':
      snake.safeTurn('RIGHT');
      break;
    case 'q':
      process.exit(0);
  }
});

