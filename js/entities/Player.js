import { GAME_WIDTH, GAME_HEIGHT } from "../core/constants.js";
import { playerData } from "../data/playerData.js";

export class Player{
    constructor(){
        this.width = playerData.width;
        this.height = playerData.height;
        this.x = (GAME_WIDTH - this.width)/2;
        this.y = (GAME_HEIGHT - this.height)/2;
        this.collisionRadius = playerData.collisionRadius;
        this.invincibilityDuration = playerData.invincibilityDuration;
        this.invicible = false;
        this.invincibilityTimer = 0;
        
       
        
        this.speed = playerData.speed;
        this.maxHealth = playerData.maxHealth;
        this.health = this.maxHealth;

        //Multipliers (for upgrades) - Applied to All weapons
        this.speedMultiplier = 1;
        /*
        //Collision size
        this.hitboxRadius = 30;

        //Multipliers (for upgrades) - Applied to All weapons
        this.damageMultiplier = 1;
        this.fireRateMultiplier = 1;
        this.speedMultiplier = 1;
        this.rangeMultiplier = 1;

        //Weapons array - starts empty85İ
        this.weapons = [];*/
    }
    reset(){
        this.x = (GAME_WIDTH - this.width)/2;
        this.y = (GAME_HEIGHT - this.height)/2;
        this.speed = playerData.speed;
        this.speedMultiplier = 1;
        this.health = this.maxHealth;
        this.invicible = false;
        this.invincibilityTimer = 0;
    }
    update(dt, keys){
        if(this.invicible){
            this.invincibilityTimer -= dt;
            if(this.invincibilityTimer <= 0){
                this.invicible = false;
                this.invincibilityTimer = 0;
            }
        }

        let dx = 0, dy = 0;

        if(keys['w'] || keys['arrowup']) dy -= 1;
        if(keys['s'] || keys['arrowdown']) dy += 1;
        if(keys['d'] || keys['arrowright']) dx += 1;
        if(keys['a'] || keys['arrowleft']) dx -= 1;

        //Normalize the dioganal movement
        if(dx || dy){
            const len = Math.sqrt(dx * dx + dy * dy);
            dx /= len;
            dy /= len;
            this.x += dx * this.speed * this.speedMultiplier * dt;
            this.y += dy * this.speed * this.speedMultiplier * dt;
        }
        
        //Keep the player in bounds
        this.x = Math.max(0, Math.min(GAME_WIDTH - this.width, this.x));
        this.y = Math.max(0, Math.min(GAME_HEIGHT - this.width, this.y));
    }
    takeDamage(amount){
        if(this.invicible) return false;

        this.health = Math.max(0, this.health - amount);
        this.invicible = true;
        this.invincibilityTimer = this.invincibilityDuration;
        return true;
    }
    isDead(){
        return this.health <= 0;
    }

}