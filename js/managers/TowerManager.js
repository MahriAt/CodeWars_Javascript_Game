import { Tower } from "../entities/Tower.js";
import { tower } from "../data/towerData.js";

export class TowerManager {
    constructor(map, projectileManager) {
        this.map = map;
        this.towers = [];
        this.projectileManager = projectileManager;
    }

    placeTower(type, col, row) {
        const data = tower[type];
        if (!data) {
            console.warn(`Unknown tower type: ${type}`);
            return null;
        }

        const worldPos = this.map.gridToWorld(col, row);
        const Placedtower = new Tower(data, col, row, worldPos.x, worldPos.y, this.projectileManager);
        this.towers.push(Placedtower);
        console.log("total towers now:", this.towers.length);
        return tower;
    }

    getActiveTowers() {
        return this.towers;
    }

    update(dt, enemies) {
        for (const tower of this.towers) {
            tower.update(dt, enemies);
        }
    }
    reset(){
        this.towers = [];
    }
}