import { Enemy } from "../entities/Enemy.js";
import { enemyData } from "../data/enemyData.js";
import { ObjectPooler } from "../utils/ObjectPooler.js";
import { BehaviourFactory } from "../entities/behaviours/BehaviourFactory.js";

const ENEMY_POOL_SIZE = 10;

export class EnemyManager{
    constructor(path){
        this.path = path;
        this.pools = {};
        

        //create a pool for each enemy type
        for( const type in enemyData){
            this.pools[type] = new ObjectPooler(() => {
                const data = enemyData[type];
                
                return new Enemy(data, this.path);
            }, ENEMY_POOL_SIZE, `enemy:${type}`);
        }
    }
    spawn(type){
        const pool = this.pools[type];
        if(!pool){
            console.warn(`Unknown enemy type: ${type}`);
            return null;
        }
        console.log(type);
        const enemy = pool.get();
        const start = this.path[0];
        enemy.spawn(start.x, start.y)
        return enemy;
        
    }
    getActiveEnemies(){
        const enemies = [];
        for (const type in this.pools){
            enemies.push(...this.pools[type].active);
        }
        return enemies;
    }
    update(dt){
        for (const type in this.pools){
            this.pools[type].updateAll(dt);
        }
        
    }
    reset(){
        for (const type in this.pools){
            this.pools[type].releseAll();
        }
        
    }
    updatePath(path){
        this.path = path;
        for( const type in enemyData){
            this.pools[type] = new ObjectPooler(() => {
                const data = enemyData[type];
                
                return new Enemy(data, this.path);
            }, ENEMY_POOL_SIZE);
        }
        return this;
    }

}