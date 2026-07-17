import { GAME_WIDTH, GAME_HEIGHT, ENEMY_SPAWN_INTERVAL, ENEMY_SPAWN_MARGIN } from "../core/constants.js";
import { enemyData } from "../data/enemyData.js";


export class EnemySpawner{
    constructor(enemyManager, path){
        this.enemyManager = enemyManager;
        this.path = path;

        this.spawmTimer = 0;
        this.spawnInterval = 1;
        this.enemiesToSpawn = 0;
        this.enemiesSpawned = 0;
        this.spawning = false;
        //Cache enemy types from the data
        this.enemyTypes = [];
        for (const type in enemyData){
            this.enemyTypes.push(type);
        }

    }
    update(dt){
        if (!this.spawning) return;
        this.spawmTimer += dt;
        if(this.spawmTimer >= this.spawnInterval){
            
            this.spawmTimer -= this.spawnInterval;
            if (this.enemiesSpawned < this.enemiesToSpawn) {
                this.enemyManager.spawn(this.enemyType);
                this.enemiesSpawned++;
            }

            if (this.enemiesSpawned >= this.enemiesToSpawn) {
                this.spawning = false;
            }
        }
    }
    spawnWave(waveConfig){
        //choose random enemy type 
        this.enemyType = this.enemyTypes[Math.floor(Math.random() * this.enemyTypes.length)];
        this.enemiesToSpawn = waveConfig.count;
        this.enemiesSpawned = 0;
        this.spawnInterval = waveConfig.interval ?? 1;
        this.spawnTimer = 0;
        this.spawning = true;

        
        /*switch(edge){
            case 0: //top
                x = Math.random() *  GAME_WIDTH;
                y = -ENEMY_SPAWN_MARGIN;
                break;
            case 1: // left
                x = GAME_WIDTH + ENEMY_SPAWN_MARGIN;
                y = Math.random() * GAME_HEIGHT;
                break;
            case 2: //bottom
                x = Math.random() *  GAME_WIDTH;
                y = GAME_HEIGHT + ENEMY_SPAWN_MARGIN;
                break;
            case 3: // right
                x = -ENEMY_SPAWN_MARGIN;
                y = Math.random() * GAME_HEIGHT;
                break;
            default:
                x = -ENEMY_SPAWN_MARGIN;
                y = Math.random() * GAME_HEIGHT;
        }*/
        //this.enemyManager.spawn(type, x, y)
    }
    reset(){
        this.spawmTimer = 0;
        this.enemiesSpawned = 0;
        this.enemiesToSpawn = 0;

    }
    setPath(enemyManager, path){
        this.enemyManager = enemyManager;
        this.path = path;
        return this;
    }
}