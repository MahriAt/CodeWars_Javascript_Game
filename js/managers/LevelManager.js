import { TILE, COLS, ROWS } from "../core/constants.js";
import { LEVEL } from "../data/levelData.js";

export class LevelManager {
    constructor(level){
        this.level = level;
        this.bonusGold = 100;
        
    }
    createEmptyGrid(cols, rows, fillValue = TILE.GRASS) {
    return Array.from({ length: rows }, () => Array(cols).fill(fillValue));
    }

    carvePath(grid, waypointCells) {
    // walks between waypoint cells and marks every cell in between as PATH
    for (let i = 0; i < waypointCells.length - 1; i++) {
        let { col: c1, row: r1 } = waypointCells[i];
        const { col: c2, row: r2 } = waypointCells[i + 1];

        while (c1 !== c2 || r1 !== r2) {
        grid[r1][c1] = TILE.PATH;
        if (c1 !== c2) c1 += c1 < c2 ? 1 : -1;
        else if (r1 !== r2) r1 += r1 < r2 ? 1 : -1;
        }
        grid[r2][c2] = TILE.PATH; // mark final cell
    }
    return grid;
    }
    createMap(){
        const levelInfo = LEVEL[this.level];
        const levelMap = {
            grid: this.carvePath(this.createEmptyGrid(COLS, ROWS), levelInfo.path),
            path: levelInfo.path,
        };
        return levelMap;
    }

    goToNextLevel(){
        this.level++;
        if (!LEVEL[this.level]) {
            // no more levels defined — this was the last one
            return null;
        }

        const newLevel = this.createMap();
        return newLevel;
    }
    getCurrentLevel(){
        return this.level;
    }
    getBonusGold(){
        return this.bonusGold;
    }
    getEnemyWave(){
        return LEVEL[this.level].waves;
    }
    
}