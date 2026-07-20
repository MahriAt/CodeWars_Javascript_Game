import { GAME_WIDTH, GAME_HEIGHT, ASPECT_RATIO, CANVAS_MARGIN, GAME_STATES, EVENTS } from "./constants.js";
import { EventEmitter } from "./EventEmitter.js";
import { RenderSystem } from "../systems/RenderSystem.js";
import { DragDropManager } from "../managers/DragDropManager.js";
import { ImageManager } from "../managers/ImageManager.js";
import { AudioManager } from "../managers/AudioManager.js";
import { UIManager } from "../managers/UIManager.js";
import { EnemyManager } from "../managers/EnemyManager.js";
import { EnemySpawner } from "../managers/EnemySpawner.js";
import { CollisionSystem } from "../systems/CollisionSystem.js";
import { CollisionManager } from "../managers/CollisionManager.js";
import { LEVEL } from "../data/levelData.js";
import { GameMap } from "../GameMap.js";
import { LevelManager } from "../managers/LevelManager.js";
import { Castle } from "../entities/Castle.js";
import { TowerManager } from "../managers/TowerManager.js";
import { ProjectileManager } from "../managers/ProjectileManager.js";
import { WaveManager } from "../managers/WaveManager.js";
import { Player } from "../entities/Player.js";

export class Game{
    constructor(){
        this.canvas = document.getElementById("gameCanvas");
        this.events = new EventEmitter();
        
        
        this.speedUp = false;

        this.imageManager = new ImageManager();
        this.levelManager = new LevelManager(1);
        this.audioManager = new AudioManager();
        this.dragDropManager = new DragDropManager();
        this.uiManager = new UIManager(this.events, this.dragDropManager, this.imageManager);
        
        
        
        this.leveData = this.levelManager.createMap(1);
        this.levelInfo = LEVEL[1];
        this.gameMap = new GameMap(this.leveData);
        this.pixelPath = this.buildPixelPath(this.gameMap, this.gameMap.path);
        this.castlePos = this.getCastlePosition(this.pixelPath);
        


        this.enemyManager = new EnemyManager(this.pixelPath);
        this.enemySpawner = new EnemySpawner(this.enemyManager, this.pixelPath);
        this.projectileManager = new ProjectileManager();
        this.towerManager = new TowerManager(this.gameMap, this.projectileManager);
        this.player = new Player(this.uiManager);

        this.renderSystem = new RenderSystem(this.canvas, this.imageManager, this.towerManager, this.dragDropManager, this.projectileManager, this.player);
        this.collisionSystem = new CollisionSystem();
        this.collisionManager = new CollisionManager(this.collisionSystem, this.events);
        this.waveManager = new WaveManager(this.enemySpawner, LEVEL[1].waves);
        
        
        this.castle = new Castle(this.castlePos.x, this.castlePos.y, 100, this.events);
        //this.player = new Player();
        this.keys = {};
        this.lastTime = 0;
        this.time = 0;
        this.state = GAME_STATES.MENU;

        

        this.init();
    }
    async init(){
        await Promise.all([
            this.audioManager.loadAll(),
            this.imageManager.loadAll(),
            this.imageManager.load('dinosprite', './images/dinosprite.png'),
            this.imageManager.load('tilesetImage', './images/TilesetGround.png'),
            this.imageManager.load('castle', './images/castle.png'),
            this.imageManager.load('firewall', './images/firewall.png'),
            this.imageManager.load('WAF', './images/WAF.png'),
            this.imageManager.load('RateLimiter', './images/RateLimiter.png'),
            this.imageManager.load('LoadBalancer', './images/LoadBalancer.png'),
            this.imageManager.load('Cache', './images/Cache.png'),
            this.imageManager.load('Queue', './images/Queue.png'),
            this.imageManager.load('CircuitBreaker', './images/CircuitBreaker.png'),
            this.imageManager.load("weapon_attack", "./images/weapon_attack.png"),
            this.imageManager.load("weaponA", './images/weaponA.png'),
            this.imageManager.load("weaponB", './images/weaponB.png'),
            this.imageManager.load("weaponC", './images/weaponC.png'),
            this.imageManager.load("coin", './images/coin.png'),

        ]);

        //Sound Events
        this.events.on(EVENTS.SOUND, (name) => this.audioManager.play(name));
        

        //Game State events from UI buttons
        this.events.on(EVENTS.GAME_CHOOSE_TOWER, () => this.chooseTower());
        this.events.on(EVENTS.GAME_START, ()=> this.startGame());
        this.events.on(EVENTS.GAME_PAUSE, () => this.pause());
        this.events.on(EVENTS.GAME_RESUME, () => this.resume());
        this.events.on(EVENTS.GAME_RETURN_TO_MENU, () => this.returnToMenu());
        this.events.on(EVENTS.GAME_NEXT_LEVEL, () => this.nextlevel());
        this.events.on(EVENTS.SPEEDUP_ON, () => this.speedUp = true);
        this.events.on(EVENTS.SPEEDUP_OFF, () => this.speedUp = false);
        this.events.on(EVENTS.GAME_LEVEL_PREVIEW, () => this.levelPreview());
        

        //Castle related events
        this.events.on(EVENTS.CASTLE_DAMAGED, (health, maxHealth) =>{
            this.events.emit(EVENTS.SOUND, 'player_hurt');
            this.uiManager.updateStats(this.castle.getSystem());
        })
        this.events.on(EVENTS.CASTLE_DESTROYED, () => {
            this.events.emit(EVENTS.SOUND, 'game_over');
            this.gameOver();
        });

        this.renderSystem.DragAndDropTower(this.gameMap);
        


        this.uiManager.showPanel('mainMenu');

        this.resizeCanvas();
        window.addEventListener('resize', ()=> this.resizeCanvas());
        this.setupInput();
        this.uiManager.renderStats();

        //start game loop
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.gameLoop(t));

    }
     gameLoop(timestamp){
        let dt;
        if(this.speedUp)  dt = Math.min((timestamp - this.lastTime)/1000, 0.1)*2;
        else  dt = Math.min((timestamp - this.lastTime)/1000, 0.1);
        this.lastTime = timestamp;

        if(this.state === GAME_STATES.PLAYING){
            this.time += dt;
            this.uiManager.updateTimer(this.time);
        }

        const activeEnemies = this.enemyManager.getActiveEnemies();
        this.update(dt, activeEnemies);
        this.renderSystem.render(this.castle, this.gameMap, this.state, activeEnemies);
        requestAnimationFrame((t) => this.gameLoop(t));

        
    }
    update(dt, activeEnemies){
        if(this.state !== GAME_STATES.PLAYING) return;
        
        this.enemyManager.update(dt);
        this.enemySpawner.update(dt);
        this.collisionManager.update(this.castle, activeEnemies);
        this.towerManager.update(dt, this.enemyManager.getActiveEnemies());
        this.projectileManager.update(dt);
        const waveCleared = !this.enemySpawner.spawning && this.enemyManager.getActiveEnemies().length === 0;

        if (waveCleared) {
            if (!this.waveManager.allWavesSpawned()) {
                this.waveManager.startNextWave(); // automatically begin the next one
            } else {
                this.checkWinCondition();
            }
        }
        //this.checkLoseCondition();
        //this.checkWinCondition();
    }
    
   
    
    setupInput(){
        //when pressed the key
        window.addEventListener('keydown', (e) => {
            console.log(e.key);
            this.keys[e.key.toLocaleLowerCase()] = true;
            if (e.key === 'Escape'){
                if (this.state === GAME_STATES.PLAYING){
                    this.pause();
                } else if (this.state === GAME_STATES.PAUSED){
                    this.resume();
                }
            }
            if(e.key === 'u'){
                this.state = GAME_STATES.NEXT_LEVEL;
                this.uiManager.showPanel('nextLevel');
            }
            //updateStats
        });
        //when released the key
        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLocaleLowerCase()] = false;
        });

        //Clear all keys when the context menu opens
        window.addEventListener('contextmenu', () => {
            this.keys = {};
        });
        //Clear all keys when window loses focus
        window.addEventListener('blur', () => {
            this.keys ={};
        });

    }

    levelPreview(){
        this.castle.reset();
        this.enemyManager.reset();
        this.enemySpawner.reset();
        this.towerManager.reset();


        this.uiManager.hideAllPanels();
        this.uiManager.renderLevelPreview(this.levelManager.getEnemyWave(), this.castle.getSystem(), this.levelManager.getCurrentLevel());
        this.uiManager.showPanel('levelPreview');



        
        this.state = GAME_STATES.GAME_PREVIEW;
    }

    chooseTower(){
        this.uiManager.hideAllPanels();
        this.uiManager.showTowers();
        this.player.displayGold();
        this.uiManager.renderTowerCards(this.levelManager.getCurrentLevel());
         this.uiManager.updateStats(this.castle.getSystem());

        this.state = GAME_STATES.GAME_TOWERS;
        
    }
    startGame(){
        this.events.emit(EVENTS.SOUND, 'button_click');
        this.state = GAME_STATES.PLAYING;
        this.uiManager.hideAllPanels();
        this.time = 0;
        this.uiManager.showHUD();

        //Reset player position
        
        this.castle.reset();
        this.enemyManager.reset();
        this.enemySpawner.reset();
        this.waveManager.reset();
        
        //this.waveManager.startNextWave();
        
        this.uiManager.updateHealthBar(this.castle.health, this.castle.maxHealth);
        this.lastTime = performance.now();
        
        

    }
    pause(){
        this.events.emit(EVENTS.SOUND, 'pause');
        this.state = GAME_STATES.PAUSED;
        this.uiManager.showPanel('pauseMenu')
    }
    resume(){
        this.events.emit(EVENTS.SOUND, 'unpause');
        this.state = GAME_STATES.PLAYING;
        this.uiManager.hideAllPanels();
    }
    returnToMenu(){
        this.events.emit(EVENTS.SOUND, 'button_click');
        this.state = GAME_STATES.MENU;
        this.uiManager.hideAllPanels();
        this.uiManager.showPanel('mainMenu');
        this.uiManager.hideHUD();
        this.towerManager.reset();
        this.castle.reset();
        this.enemyManager.reset();
        this.enemySpawner.reset();
        this.waveManager.reset();
    }
    gameOver(){
        this.state = GAME_STATES.GAME_OVER;
        this.uiManager.hideHUD();
        this.uiManager.showPanel('gameOverMenu');
        
    }
    nextlevel(){
        const newLevel = this.levelManager.goToNextLevel();
        if(newLevel === null){
            this.gameOver();
        }else{
        this.uiManager.hideAllPanels();
        
        this.gameMap = this.gameMap.updateLevelData(newLevel);
        
        this.pixelPath = this.buildPixelPath(this.gameMap, this.gameMap.path);
        this.castlePos = this.getCastlePosition(this.pixelPath);
        this.castle = this.castle.updateCastlePos(this.castlePos.x, this.castlePos.y);

        this.enemyManager = this.enemyManager.updatePath(this.pixelPath);
        this.enemySpawner = this.enemySpawner.setPath(this.enemyManager, this.pixelPath);
        this.towerManager.reset();
        this.castle.reset();
        this.enemyManager.reset();
        this.enemySpawner.reset();
        console.log(this.levelManager.getCurrentLevel());
        this.waveManager.updateWaves(LEVEL[this.levelManager.getCurrentLevel()].waves);
        this.player.getCoins(this.levelManager.getBonusGold());
        this.levelPreview(); }
    }
    checkWinCondition() {
        const allWavesSpawned = this.waveManager.allWavesSpawned();
        const noActiveEnemies = this.enemyManager.getActiveEnemies().length === 0;
        

        if (allWavesSpawned && noActiveEnemies && this.castle.health > 0) {
            this.gameWon = true;
            this.state = GAME_STATES.NEXT_LEVEL;
            this.uiManager.showPanel('nextLevel');
        }
    }

    checkLoseCondition() {
        if (this.castle.isDestroyed()) {
            this.gameOver = true;
            //this.onLose();
        }
    }
    resizeCanvas(){
        let w, h;

        const availableWidth = window.innerWidth - CANVAS_MARGIN* 2;
        const availableHeight = window.innerHeight - CANVAS_MARGIN *2;

        if(availableWidth/availableHeight > ASPECT_RATIO){
            h = availableHeight;
            w = h * ASPECT_RATIO;
        }else{
            w = availableWidth
            h = w / ASPECT_RATIO;
        }

        this.canvas.width = GAME_WIDTH;
        this.canvas.height = GAME_HEIGHT;

        this.canvas.style.width = w + 'px';
        this.canvas.style.height = h + 'px';
        this.canvas.style.margin = '${margin}px'
    }
    buildPixelPath(map, gridWaypoints) {
        return gridWaypoints.map(cell => map.gridToWorld(cell.col, cell.row));
    }
    
    getCastlePosition(pixelPath) {
        return pixelPath[pixelPath.length - 1];
    }

}