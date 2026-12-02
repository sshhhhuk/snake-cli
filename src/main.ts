process.stdout.write('Snake Game\n');

process.stdin.setRawMode(true);

process.stdin.on('data', function handleInput(data) {
  const input = data.toString();

  switch(input) {
    case 'w': 
      process.stdout.write('UP\n');
      break;
    case 'a': 
      process.stdout.write('LEFT\n');
      break;
    case 's': 
      process.stdout.write('DOWN\n');
      break;
    case 'd': 
      process.stdout.write('RIGHT\n');
      break;
    case 'q': 
      process.exit(0);
  }
});

