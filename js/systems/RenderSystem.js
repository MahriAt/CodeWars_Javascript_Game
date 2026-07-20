import { GAME_WIDTH, GAME_HEIGHT, GRID_SIZE, GAME_STATES, TILE, tileVisualMap } from "../core/constants.js";
import { Player } from "../entities/Player.js";
import { enemySpriteConfig } from "../spriteConfig.js";
import { getTileSourceRect } from "../tilesetConfig.js";
import { tower } from "../data/towerData.js";

export class RenderSystem {
    constructor(canvas, imageManager, towerManager, dragDropManager, projectileManager, player){
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.ctx.imageSmoothingEnabled = false;
        this.imageManager = imageManager;
        this.towerManager = towerManager;
        this.dragDropManager = dragDropManager;
        this.projectileManager = projectileManager;
        this.player = player;
    }
    render(castle, map, state, enemies = []){
        if(state === GAME_STATES.MENU){
            this.renderMenuBackground();
        } else{
            //Background
            this.ctx.fillStyle = "#0f3460",
            this.ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
            this.renderMap(map);
            this.renderEnemies(enemies);
            
            this.renderCastleDebug(castle);
            this.renderCastle(castle);

            
            this.renderDragPreview(map);
            this.renderTowers(this.towerManager.getActiveTowers(), map);
            this.renderProjectiles(this.projectileManager.getActive());

        }

        
    }
    renderPlayer(player){
        const palyerImage = this.imageManager.get('player');

        if(player.invicible){
            this.ctx.globalAlpha = 0.2 + 0.6 * Math.abs(Math.sin(player.invincibilityTimer * 10));
        }

        if(palyerImage){
            this.ctx.drawImage(palyerImage, player.x, player.y, player.width, player.height);
        }else{
            this.ctx.fillStyle = "#1a1a2e";
            this.ctx.fillRect(player.x, player.y, player.width, player.height);
            this.ctx.strokeStyle = "white";
            this.ctx.strokeRect(player.x, player.y, player.width, player.height);
        }
        this.ctx.globalAlpha  = 1;
        
    }
    renderEnemies(enemies){
        for(let i = 0; i < enemies.length; i++){
            const enemy = enemies[i];
            //const enemyImage = this.imageManager.get(enemy.data.image);
            

            const config = enemySpriteConfig[enemy.spriteKey];
            const anim = config.animations[enemy.action];
            const image = this.imageManager.get(enemy.spriteKey);

            const frameIndex = anim.start + enemy.currentFrame;
            const sx = frameIndex * config.frameWidth;
            const sy = 0;

            const drawWidth = config.frameWidth * 1.5;
            const drawHeight = config.frameHeight * 1.5;

            /*this.ctx.drawImage(
                image,
                sx, sy, config.frameWidth, config.frameHeight,
                enemy.x - drawWidth / 2, enemy.y - drawHeight / 2,
                drawWidth, drawHeight
            );*/

            if(image){
                
               this.ctx.save();
                this.renderHealthBar(enemy);
                // Move origin to the enemy's draw position (once, for both branches)
                this.ctx.translate(enemy.x, enemy.y);

                if (enemy.facingLeft) {
                this.ctx.scale(-1, 1); // flip horizontally around the translated origin
                }
                if(enemy.invicible){
                    this.ctx.globalAlpha = 0.2 + 0.6 * Math.abs(Math.sin(enemy.invincibilityTimer * 10));
                }
                // Always draw relative to (0,0) now — translate/scale handles position + flip
                this.ctx.drawImage(
                    image,
                    sx, sy, config.frameWidth, config.frameHeight,
                    -drawWidth / 2, -drawHeight / 2,
                    drawWidth, drawHeight
                );
                

                this.ctx.restore();
                
            } else {
                this.ctx.fillStyle = enemy.data.color;
                this.ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
            }
        }
    }

    renderHealthBar(enemy) {
        const barWidth = enemy.width ?? 32;
        const barHeight = 5;
        const yOffset = 8; // gap above the sprite

        const x = enemy.x - barWidth / 2;
        const y = enemy.y - (enemy.height ?? 32) / 2 - yOffset;

        const healthPercent = Math.max(0, enemy.health / enemy.maxHealth);

        this.ctx.save();

        // background (empty/damaged portion)
        this.ctx.fillStyle = "#333";
        this.ctx.fillRect(x, y, barWidth, barHeight);

        // foreground (current health)
        this.ctx.fillStyle = healthPercent > 0.5 ? "#4caf50" : healthPercent > 0.25 ? "#ffb300" : "#e53935";
        this.ctx.fillRect(x, y, barWidth * healthPercent, barHeight);

        // optional border
        this.ctx.strokeStyle = "#000";
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x, y, barWidth, barHeight);

        this.ctx.restore();
    }
    renderMap(map) {
        const tilesetImage = this.imageManager.get('tilesetImage');
        if (!tilesetImage) return;
        for (let row = 0; row < map.rows; row++) {
            for (let col = 0; col < map.cols; col++) {
                const tileType = map.getTile(col, row);
                const visualName = tileVisualMap[tileType];
                const rect = getTileSourceRect(visualName);

                if (!rect) continue;

                this.ctx.drawImage(
                tilesetImage,
                rect.sx, rect.sy, rect.sWidth, rect.sHeight,
                col * GRID_SIZE, row * GRID_SIZE,
                GRID_SIZE, GRID_SIZE
                );
            }
        }
    }
    renderGrid(){
        this.ctx.strokeStyle = "rgba(255, 255, 255, 0.1";
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        
        for(let i = 0; i < GAME_WIDTH; i += GRID_SIZE){
            
            this.ctx.moveTo(i, 0); // pasition of the drawn object x and y
            this.ctx.lineTo(i, GAME_HEIGHT); //start and end of the object
            
        }
        for(let i = 0; i < GAME_HEIGHT; i += GRID_SIZE){
            
            this.ctx.moveTo(0, i); // pasition of the drawn object x and y
            this.ctx.lineTo(GAME_WIDTH, i); //start and end of the object
            
        }
        this.ctx.stroke();
    }
    renderMenuBackground(){
        this.ctx.fillStyle = "#0f3460";
        this.ctx.fillRect(0, 0,GAME_WIDTH, GAME_HEIGHT);
        
    }
    renderCastle(castle) {
        const image = this.imageManager.get("castle");
        const size = GRID_SIZE * 4; // castles are usually bigger than 1 tile

        this.ctx.drawImage(
            image,
            castle.x - size/1.5,
            castle.y - 100- size / 2,
            size,
            size
        );
    }
    renderCastleDebug(castle) {
        this.ctx.save();
        this.ctx.strokeStyle = "red";
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(castle.x, castle.y, castle.collisionRadius, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.restore();
    }

    DragAndDropTower(map){
        
        this.canvas.addEventListener("dragover", (e) => {
            e.preventDefault(); // required to allow dropping
            e.dataTransfer.dropEffect = "copy";
            const rect = this.canvas.getBoundingClientRect();
            const scaleX = this.canvas.width / rect.width;
            const scaleY = this.canvas.height / rect.height;
            const x = (e.clientX - rect.left) * scaleX;
            const y = (e.clientY - rect.top) * scaleY;

            const { col, row } = map.worldToGrid(x, y);
            this.dragDropManager.updateHover(col, row, map.isBuildable(col, row));
        });

        this.canvas.addEventListener("dragleave", () => {
           this.dragDropManager.active = false;
        });

        this.canvas.addEventListener("drop", (e) => {
            e.preventDefault();

            const towerType = e.dataTransfer.getData("text/plain");
            if (!towerType) return;

            const rect = this.canvas.getBoundingClientRect();
            const scaleX = this.canvas.width / rect.width;
            const scaleY = this.canvas.height / rect.height;
            const x = (e.clientX - rect.left) * scaleX;
            const y = (e.clientY - rect.top) * scaleY;
            const { col, row } = map.worldToGrid(x, y);
            
            this.gold = this.player.gold;

            if (map.isBuildable(col, row) && this.gold >= tower[towerType].price) {
                this.towerManager.placeTower(towerType, col, row);
                this.player.buyTowers(tower[towerType].price)
                console.log('you placed tower!');
            } else {
                console.log("Can't place tower here or not enough gold");
            }
            this.dragDropManager.endDrag();
        });
    }
    renderDragPreview(map) {
        const drag = this.dragDropManager;
        if (!drag.active || drag.col === null) return;

        const worldPos = map.gridToWorld(drag.col, drag.row);
        const image = this.imageManager.get(tower[drag.towerType].image);
        const size = GRID_SIZE;

        this.ctx.save();
        this.ctx.globalAlpha = 0.6;
        this.ctx.drawImage(image, worldPos.x - size / 2, worldPos.y - size / 2, size, size*2);

        this.ctx.globalAlpha = 0.3;
        this.ctx.fillStyle = drag.valid ? "lime" : "red";
        this.ctx.fillRect(drag.col * GRID_SIZE, drag.row * GRID_SIZE, GRID_SIZE, GRID_SIZE*2);
        
        this.ctx.strokeStyle = "red";
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(worldPos.x, worldPos.y, tower[drag.towerType].range, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.restore();
    }
    renderTowers(towers, map) {
        for (const tower of towers) {
            const image = this.imageManager.get(tower.data.image); // or however tower stores its sprite key
            const worldPos = map.gridToWorld(tower.col, tower.row);
            
            const size = GRID_SIZE;

            this.ctx.drawImage(
                image,
                worldPos.x - size / 2,
                worldPos.y - size / 2,
                size,
                size*2
            );
            this.ctx.save();
            this.ctx.strokeStyle = "red";
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(tower.x, tower.y, tower.range, 0, Math.PI * 2);
            this.ctx.stroke();
            this.ctx.restore();
        }
    }

    renderProjectiles(projectiles) {
        //console.log("rendering projectiles, count:", projectiles.length);
        for (const p of projectiles) {
            //console.log("drawing at", p.x, p.y, "frame:", p.currentFrame);
            const image = this.imageManager.get(p.spriteConfig.sheet);
            
            const sx = p.currentFrame * p.spriteConfig.frameWidth;
            const sy = 0;

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.angle); // face direction of travel
            const drawSize = 24;

            this.ctx.drawImage(
                image,
                sx, sy, p.spriteConfig.frameWidth, p.spriteConfig.frameHeight,
                -drawSize / 2, -drawSize / 2,   // destination: centered, much smaller
                drawSize, drawSize
            );

            this.ctx.restore();
        }
    }
}