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
        this.cpu =  100;
        this.memory =  100;
        this.database =  100;
        this.network =  100;
        this.appHealth =  100;
        this.errorRate = 0;
    }
    takeDamage(amount, damageType) {
        if (!(damageType in this) || typeof this[damageType] !== "number") {
            console.warn(`Invalid castle damageType: ${damageType}`);
            return;
        }
        this[damageType] = Math.max(0, this[damageType] - amount);
        return true;
    }

    isDestroyed() {
        return this.cpu <= 0 || this.memory <= 0 || this.database <= 0 ||
               this.network <= 0 || this.appHealth <= 0;
    }
    updateCastlePos(x, y){
        this.x = x;
        this.y = y;
        return this;
    }
    reset(){
        this.cpu =  100;
        this.memory =  100;
        this.database =  100;
        this.network =  100;
        this.appHealth =  100;
        this.errorRate = 0;
    }
    getSystem(){
        return [this.cpu, this.memory, this.database, this.network, this.appHealth, this.errorRate];
    }
}