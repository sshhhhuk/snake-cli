import type GameService from "../service/game-service.js";

export default class Renderer {
  private readonly fullGameTitle = String.raw` ____              _           ____
/ ___| _ __   __ _| | _____   / ___| __ _ _ __ ___   ___
\___ \| '_ \ / _\ | |/ / _ \ | |  _ / _/ | '_ \ _ \ / _ \
 ___) | | | | (_| |   <  __/ | |_| | (_| | | | | | |  __/
|____/|_| |_|\__,_|_|\_\___|  \____|\__,_|_| |_| |_|\___|`;
  private readonly shortGameTitle = 'Snake Game';
  private readonly gameOverMessage = 'GAME OVER!'
  private readonly titleFieldGap = 1;
  private readonly snakeHeadSymbol = 'O';
  private readonly snakeBodySymbol = 'o';
  private readonly foodSymbol = '*';
  private readonly gameService: GameService;
  private readonly field: {
    height: number;
    width: number;
  };

  constructor(gameService: GameService) {
    this.gameService = gameService;
    this.field = gameService.getFieldSize();
  }

  public renderGame() {
    console.clear();
    const title = this.chooseTitle();
    const gameOffsetY = Math.floor((process.stdout.rows - (this.field.height + title.split('\n').length + this.titleFieldGap)) / 2);
    process.stdout.cursorTo(0, gameOffsetY);
    this.renderTitle(title);
    process.stdout.write('\n'.repeat(this.titleFieldGap));
    this.renderField();
  }

  private renderTitle(title: string) {
    const titleLines = title.split('\n');
    const titleOffsetX = Math.floor((process.stdout.columns - this.getTitleWidth(title)) / 2);
    titleLines.forEach(function renderTitleLine(line) {
      process.stdout.cursorTo(titleOffsetX);
      process.stdout.write(`${line}\n`);
    });
  }
  private chooseTitle() {
    const fullTitleWidth = this.getTitleWidth(this.fullGameTitle);
    if (process.stdout.columns >= fullTitleWidth) {
      return this.fullGameTitle;
    } else {
      return this.shortGameTitle;
    }
  }

  private getTitleWidth(title: string) {
    const titleLines = title.split('\n');
    const lineLengths = titleLines.map(function getLineLength(line) {
      return line.length;
    });
    return Math.max(...lineLengths);
  }

  private renderField() {
    const head = this.gameService.getSnakeCoordinates()[0]!;
    const food = this.gameService.getFoodCoordinates();
    const fieldOffsetX = Math.floor((process.stdout.columns - this.field.width) / 2);
    for (let i = 0; i < this.field.height; i++) {
      process.stdout.cursorTo(fieldOffsetX);
      for (let j = 0; j < this.field.width; j++) {
        if (head.x === j && head.y === i) {
          process.stdout.write(this.snakeHeadSymbol);
        } else if (this.gameService.isCellOccupiedBySnake(j, i)) {
          process.stdout.write(this.snakeBodySymbol);
        } else if (food.x === j && food.y === i) {
          process.stdout.write(this.foodSymbol);
        } else {
          process.stdout.write('.');
        }
      }
      process.stdout.write('\n');
    }
  }

  public displayGameOverMessage() {
    process.stdout.write(this.gameOverMessage);
  }
}
