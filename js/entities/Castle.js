import { EVENTS, GRID_SIZE } from "../core/constants.js";


export class Castle {
    constructor(x, y, maxHealth = 10, events){
        this.x = x;
        this.y = y;
        this.width = GRID_SIZE * 4;
        this.height = GRID_SIZE * 4;
        this.collisionRadius = this.width / 2; 

        this.events = events;

        this.maxHealth = maxHealth;
        this.health = maxHealth;
    }
    takeDamage(amount) {
        this.health -= amount;
        console.log(this.health);
        if (this.health < 0) this.health = 0;
        return true;
    }

    isDestroyed() {
        return this.health <= 0;
    }
    updateCastlePos(x, y){
        this.x = x;
        this.y = y;
        return this;
    }
    reset(){
        this.health = this.maxHealth;
    }
}