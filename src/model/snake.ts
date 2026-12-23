import type { Coordinates } from "./coordinates.js";
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export default class Snake {
  private readonly coordinates: Coordinates[];
  private readonly headCoordinates: Coordinates;
  private currentDirection: Direction;
  private nextDirection: Direction;

  constructor(coordinates: Coordinates[], currentDirection: Direction) {
    if (coordinates.length === 0) {
      throw new Error('Snake must have at least one segment');
    }
    this.coordinates = structuredClone(coordinates);
    this.currentDirection = currentDirection;
    this.headCoordinates = this.coordinates[0]!;
    this.nextDirection = currentDirection;
  }

  public move() {
    this.currentDirection = this.nextDirection;
    for (let i = this.coordinates.length - 1; i >= 1; i--) {
      Object.assign(this.coordinates[i]!, this.coordinates[i - 1]);
    }
    switch (this.currentDirection) {
      case 'UP':
        this.headCoordinates.y--;
        break;
      case 'LEFT':
        this.headCoordinates.x--;
        break;
      case 'DOWN':
        this.headCoordinates.y++;
        break;
      case 'RIGHT':
        this.headCoordinates.x++;
        break;
    }
  }

  public grow(nextBodyElement: Coordinates) {
    this.coordinates.push({ ...nextBodyElement });
  }

  public selfCollision() {
    return this.coordinates.some((coordinates, index) =>
      index !== 0 && coordinates.x === this.headCoordinates.x && coordinates.y === this.headCoordinates.y);
  }

  public safeTurn(nextDirection: Direction) {
    switch (nextDirection) {
      case 'UP':
        if (this.currentDirection !== 'DOWN') {
          this.nextDirection = 'UP';
        }
        break;
      case 'LEFT':
        if (this.currentDirection !== 'RIGHT') {
          this.nextDirection = 'LEFT';
        }
        break;
      case 'DOWN':
        if (this.currentDirection !== 'UP') {
          this.nextDirection = 'DOWN';
        }
        break;
      case 'RIGHT':
        if (this.currentDirection !== 'LEFT') {
          this.nextDirection = 'RIGHT';
        }
        break;
    }
  }

  public getCoordinates(): ReadonlyArray<Readonly<Coordinates>> {
    return this.coordinates;
  }

  public getHeadCoordinates(): Readonly<Coordinates> {
    return this.headCoordinates;
  }

  public getTailCoordinates(): Readonly<Coordinates> {
    return this.coordinates[this.coordinates.length - 1]!;
  }
}
