import type { Coordinates } from "../model/coordinates.js";
import type Snake from "../model/snake.js";
import type { Direction } from "../model/snake.js";

export default class GameService {
  private readonly rows: number;
  private readonly columns: number;
  private readonly snake: Snake;
  private readonly head: Readonly<Coordinates>;
  private food: Coordinates;
  private gameOver = false;

  constructor(rows: number, columns: number, snake: Snake) {
    this.rows = rows;
    this.columns = columns;
    this.snake = snake;
    this.head = this.snake.getHeadCoordinates();
    this.food = this.generateFoodCoordinates();
  }

  updateGameState() {
    if (!this.gameOver) {
      const previousTail = { ...this.snake.getTailCoordinates() }
      this.snake.move()
      if (this.isFoodEaten()) {
        this.snake.grow(previousTail);
        this.food = this.generateFoodCoordinates();
      }
      if (this.snake.selfCollision() || this.checkWallCollision()) {
        this.gameOver = true;
      }
    }
  }

  private isFoodEaten() {
    return this.head.x === this.food.x && this.head.y === this.food.y
  }

  private generateFoodCoordinates(): Coordinates {
    let foodX;
    let foodY;
    do {
      foodX = Math.floor(Math.random() * this.columns);
      foodY = Math.floor(Math.random() * this.rows);
    } while (this.isCellOccupiedBySnake(foodX, foodY))
    return { x: foodX, y: foodY };
  }

  private isCellOccupiedBySnake(x: number, y: number) {
    return this.snake.getCoordinates().some((coordinates) => coordinates.x === x && coordinates.y === y);
  }

  private checkWallCollision() {
    return this.head.x < 0 || this.head.y < 0 || this.head.x >= this.columns || this.head.y >= this.rows;
  }

  setSnakeDirection(nextDirection: Direction) {
    this.snake.safeTurn(nextDirection);
  }

  getSnakeCoordinates() {
    return this.snake.getCoordinates();
  }

  getFoodCoordinates(): Readonly<Coordinates> {
    return this.food;
  }

  getFieldSize() {
    return { width: this.columns, height: this.rows }
  }

  isGameOver() {
    return this.gameOver;
  }
}
