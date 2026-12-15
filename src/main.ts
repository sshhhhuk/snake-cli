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
const snakeCoordinates = [{ x: 10, y: 5 }, { x: 9, y: 5 }, { x: 8, y: 5 }];
const head = snakeCoordinates[0]!;
let currentDirection = 'RIGHT';
let nextDirection = 'RIGHT';
let foodCoordinates = generateFoodCoordinates();

// Render initial state before the first game tick.
renderGame();
const intervalId = setInterval(function gameLoop() {
  const tail = snakeCoordinates[snakeCoordinates.length - 1];
  const previousTail = { x: tail!.x, y: tail!.y }
  moveSnake();
  if (isFoodEaten()) {
    growSnake(previousTail);
    foodCoordinates = generateFoodCoordinates();
  }
  if (checkSelfCollision() || checkWallCollision()) {
    endGame();
    return;
  }
  renderGame();
}, GAME_INTERVAL_MS);

function checkSelfCollision() {
  return snakeCoordinates.some((coordinates, index) => index !== 0 && coordinates.x === head.x && coordinates.y === head.y);
}

function endGame() {
  process.stdout.write('GAME OVER!');
  clearInterval(intervalId);
}
function growSnake(previousTail: { x: number, y: number }) {
  snakeCoordinates.push(previousTail);
}
function checkWallCollision() {
  return head.x < 0 || head.y < 0 || head.x >= COLUMNS || head.y >= ROWS;
}

function isFoodEaten() {
  return head.x === foodCoordinates!.x && head.y === foodCoordinates!.y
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

function generateFoodCoordinates() {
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
      } else if (foodCoordinates.x === j && foodCoordinates.y === i) {
        process.stdout.write(FOOD_SYMBOL);
      } else {
        process.stdout.write('.');
      }
    }
    process.stdout.write('\n');
  }
}

function isCellOccupiedBySnake(x: number, y: number) {
  return snakeCoordinates.some((coordinates) => coordinates.x === x && coordinates.y === y);
}

function moveSnake() {
  currentDirection = nextDirection;
  for (let i = snakeCoordinates.length - 1; i >= 1; i--) {
    Object.assign(snakeCoordinates[i]!, snakeCoordinates[i - 1]);
  }
  switch (currentDirection) {
    case 'UP':
      head.y--;
      break;
    case 'LEFT':
      head.x--;
      break;
    case 'DOWN':
      head.y++;
      break;
    case 'RIGHT':
      head.x++;
      break;
  }
}

process.stdin.on('data', function handleInput(data) {
  const input = data.toString();
  switch (input) {
    case 'w':
      if (currentDirection !== 'DOWN') {
        nextDirection = 'UP';
      }
      break;
    case 'a':
      if (currentDirection !== 'RIGHT') {
        nextDirection = 'LEFT';
      }
      break;
    case 's':
      if (currentDirection !== 'UP') {
        nextDirection = 'DOWN';
      }
      break;
    case 'd':
      if (currentDirection !== 'LEFT') {
        nextDirection = 'RIGHT';
      }
      break;
    case 'q':
      process.exit(0);
  }
});

