import { TILE, COLS, ROWS, GRID_SIZE } from "./core/constants.js";

export class GameMap {
  constructor(levelData) {
    this.tileSize = GRID_SIZE;
    this.cols = COLS;
    this.rows = ROWS;
    this.grid = levelData.grid; // must be ROWS x COLS
    this.path = levelData.path;
  }

  getTile(col, row) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return null;
    return this.grid[row][col];
  }

  isPath(col, row) {
    return this.getTile(col, row) === TILE.PATH;
  }

  isBuildable(col, row) {
    return this.getTile(col, row) === TILE.GRASS;
  }

  worldToGrid(x, y) {
    return {
      col: Math.floor(x / this.tileSize),
      row: Math.floor(y / this.tileSize),
    };
  }

  gridToWorld(col, row) {
    return {
      x: col * this.tileSize + this.tileSize / 2,
      y: row * this.tileSize + this.tileSize / 2,
    };
  }

  updateLevelData(levelData){
    this.grid = levelData.grid; 
    this.path = levelData.path
    return this;
  }
}