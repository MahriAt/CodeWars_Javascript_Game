import { EVENTS } from "../core/constants.js";

export class CollisionManager{
    constructor(collisionSystem, events){
        this.collisionSystem = collisionSystem;
        this.events = events;
    }

    update(castle, enemies){
        this.checkCastleVsEnemies(castle, enemies);
    }
    checkCastleVsEnemies(castle, enemies){
        for(const enemy of enemies){
            if(!enemy.active) continue;
            if(this.collisionSystem.checkCircleCircle(castle, enemy)){
                enemy.active = false;
                const damageApplied = castle.takeDamage(enemy.damage, enemy.damageType);

                if(damageApplied){
                    this.events.emit(EVENTS.CASTLE_DAMAGED, castle.health, castle.maxHealth);
                    if(castle.isDestroyed()){
                        this.events.emit(EVENTS.CASTLE_DESTROYED);
                        return;
                    }
                }
                this.events.emit(EVENTS.ENEMY_DIED, enemy);
            }
        }
    }
}