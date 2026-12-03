process.stdin.setRawMode(true); 

const GAME_INTERVAL_MS = 500;
const snakeCoordinates = {x: 0, y: 0};
let currentDirection = 'RIGHT';

process.stdout.write('Snake Game\n');

setInterval(function gameLoop() {
  setSnakeCoordinates();
  printGameStatus();
}, GAME_INTERVAL_MS);

function setSnakeCoordinates() {
  switch(currentDirection) {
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

function printGameStatus() {
  process.stdout.write(`X: ${snakeCoordinates.x} Y: ${snakeCoordinates.y} ${currentDirection}\n`);
}

process.stdin.on('data', function handleInput(data) {
  const input = data.toString();

  switch(input) {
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

