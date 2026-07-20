import { GAME_HEIGHT, GAME_WIDTH, ENEMY_DESPAWN_MARGIN } from "../core/constants.js";
import { enemySpriteConfig } from "../spriteConfig.js";


export class Enemy{
    constructor(data, path){
        this.data = data;
        this.path = path;

        //Position and dimensions
        this.x = 0;
        this.y = 0;
        this.width = data.width;
        this.height = data.height;

        this.spriteKey = data.image;
        this.action = "walk";
        this.currentFrame = 0;
        this.elapsed = 0;
        this.frameDuration = 0.15;
        this.waypointIndex = 0;

        //Stats
        this.maxHealth = data.health;
        this.health = this.maxHealth;
        this.speed = data.speed;
        this.damage = data.damage;
        this.damageType = data.damageType;
        this.collisionRadius = data.collisionRadius;
        this.active = false;
        this.facingLeft = false;
        this.reachedEnd = false;
        this.invincibilityDuration = data.invincibilityDuration;
        this.invicible = false;
        this.invincibilityTimer = 0;
    }
    spawn(x, y, type){
        this.x = x;
        this.y = y;
        this.type = type;
        this.waypointIndex = 0;
        this.maxHealth = this.data.health;
        this.health = this.data.health;
        this.speed = this.data.speed;
        this.active = true;
        this.reachedEnd = false;
        //console.log( "pool:", pool);
    }
    reset(){
        this.active = false;
        this.health = this.data.health;
        this.waypointIndex = 0;
    }
    update(dt, player){

        if(!this.active || this.reachedEnd) return;
        if(this.invicible){
            this.invincibilityTimer -= dt;
            if(this.invincibilityTimer <= 0){
                this.invicible = false;
                this.invincibilityTimer = 0;
            }
        }
        const config = enemySpriteConfig[this.spriteKey];
        const anim = config.animations[this.action];

        //despawn if too far offscreen
        if(this.health <= 0){
            this.active = false;
            return;
        }

        const target = this.path[this.waypointIndex];
        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const moveDist = this.speed * dt;
        const oldX = this.x;

        

        if (distance <= moveDist) {
        this.x = target.x;
        this.y = target.y;
        this.waypointIndex++;
        if (this.waypointIndex >= this.path.length) {
            this.reachedEnd = true;
            // apply damage to player/base here if needed
        }
        } else {
        const nx = dx / distance;
        const ny = dy / distance;
        this.x += nx * moveDist;
        this.y += ny * moveDist;
        this.facingLeft = nx < 0;
        }
        if(this.x < oldX){
            this.facingLeft = true;
        } else {
            this.facingLeft = false;
        }
        this.elapsed += dt;
        if (this.elapsed >= this.frameDuration) {
            this.elapsed -= this.frameDuration;
            if (this.action === "die") {
                if (this.currentFrame < anim.frameCount - 1) this.currentFrame++;
            } else {
                this.currentFrame = (this.currentFrame + 1) % anim.frameCount;
            }
        }
    }
    takeDamage(amount){
        if(this.invicible) return false;

        this.health = Math.max(0, this.health - amount);
        this.invicible = true;
        this.invincibilityTimer = this.invincibilityDuration;
        return true;
    }
}