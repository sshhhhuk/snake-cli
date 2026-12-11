process.stdin.setRawMode(true);

const GAME_TITLE = String.raw`                               ____              _           ____
                              / ___| _ __   __ _| | _____   / ___| __ _ _ __ ___   ___
                              \___ \| '_ \ / _\ | |/ / _ \ | |  _ / _/ | '_ \ _ \ / _ \
                               ___) | | | | (_| |   <  __/ | |_| | (_| | | | | | |  __/
                              |____/|_| |_|\__,_|_|\_\___|  \____|\__,_|_| |_| |_|\___|`;
const ROWS = 10;
const COLUMNS = 20;
const GAME_INTERVAL_MS = 500;
const SNAKE_HEAD_SYMBOL = 'O';
const snakeCoordinates = { x: 10, y: 5 };
let currentDirection = 'RIGHT';

//Render initial state before the first tick.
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
  return snakeCoordinates.x < 0 || snakeCoordinates.y < 0 || snakeCoordinates.x >= COLUMNS || snakeCoordinates.y >= ROWS;
}

function renderGame() {
  console.clear();
  process.stdout.write(`${GAME_TITLE}\n`);

  for (let i = 0; i < ROWS; i++) {
    for (let j = 0; j < COLUMNS; j++) {
      if (i === snakeCoordinates.y && j === snakeCoordinates.x) {
        process.stdout.write(SNAKE_HEAD_SYMBOL);
      } else {
        process.stdout.write('.');
      }
    }
    process.stdout.write('\n');
  }
}

function moveSnake() {

  switch (currentDirection) {
    case 'UP':
      snakeCoordinates.y--;
      break;
    case 'LEFT':
      snakeCoordinates.x--;
      break;
    case 'DOWN':
      snakeCoordinates.y++;
      break;
    case 'RIGHT':
      snakeCoordinates.x++;
      break;
  }
}

process.stdin.on('data', function handleInput(data) {
  const input = data.toString();

  switch (input) {
    case 'w':
      currentDirection = 'UP';
      break;
    case 'a':
      currentDirection = 'LEFT';
      break;
    case 's':
      currentDirection = 'DOWN';
      break;
    case 'd':
      currentDirection = 'RIGHT';
      break;
    case 'q':
      process.exit(0);
  }
});

