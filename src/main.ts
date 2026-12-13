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
const snakeCoordinates = [{ x: 10, y: 5 }, { x: 9, y: 5 }, { x: 8, y: 5 }];
const head = snakeCoordinates[0]!;
let currentDirection = 'RIGHT';
let nextDirection = 'RIGHT';

// Render initial state before the first game tick.
renderGame();
const intervalId = setInterval(function gameLoop() {
  moveSnake();
  if (checkWallCollision()) {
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

function renderGame() {
  console.clear();
  const title = chooseTitle();
  const gameOffsetY = Math.floor((process.stdout.rows - (ROWS + title.split('\n').length + TITLE_FIELD_GAP)) / 2);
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
  const fieldOffsetX = Math.floor((process.stdout.columns - COLUMNS) / 2);
  for (let i = 0; i < ROWS; i++) {
    process.stdout.cursorTo(fieldOffsetX);
    for (let j = 0; j < COLUMNS; j++) {
      if (i === head.y && j === head.x) {
        process.stdout.write(SNAKE_HEAD_SYMBOL);
      } else if (checkBodyCoordinates(i, j)) {
        process.stdout.write(SNAKE_BODY_SYMBOL);
      } else {
        process.stdout.write('.');
      }
    }
    process.stdout.write('\n');
  }
}

function checkBodyCoordinates(y: number, x: number) {
  return snakeCoordinates.some((coordinates) => coordinates.y === y && coordinates.x === x);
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

