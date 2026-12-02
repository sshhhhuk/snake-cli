process.stdout.write('Snake Game\n');

process.stdin.setRawMode(true);

let currentDirection = 'RIGHT';

setInterval(printDirection, 500);

function printDirection() {
  process.stdout.write(`${currentDirection}\n`);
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

