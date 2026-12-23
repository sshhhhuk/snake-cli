import type GameService from "../service/game-service.js";

export default class InputHandler {
  private readonly gameService: GameService;
  private readonly onQuit: () => void;
  private readonly handleInput = (data: Buffer) => {
    const input = data.toString();
    switch (input) {
      case 'w':
        this.gameService.setSnakeDirection('UP');
        break;
      case 'a':
        this.gameService.setSnakeDirection('LEFT');
        break;
      case 's':
        this.gameService.setSnakeDirection('DOWN');
        break;
      case 'd':
        this.gameService.setSnakeDirection('RIGHT');
        break;
      case 'q':
        this.stopListening();
        this.onQuit();
    }
  }

  constructor(gameService: GameService, onQuit: () => void) {
    this.gameService = gameService;
    this.onQuit = onQuit;

  }

  public startListening() {
    process.stdin.setRawMode(true);
    process.stdin.on('data', this.handleInput);
  }

  private stopListening() {
    process.stdin.pause();
    process.stdin.setRawMode(false);
    process.stdin.off('data', this.handleInput);
  }
}
