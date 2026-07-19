import { EVENTS } from "../core/constants.js";
import { tower } from "../data/towerData.js";
import { System } from "../data/systemData.js";


export class UIManager{
    constructor(events, dragDropManager){
        this.events = events;
        this.dragDropManager = dragDropManager;
        this.emptyDragImage = new Image();
        this.emptyDragImage.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBTAA7";

        this.hudEl = document.getElementById('hud');
        this.timerEl = document.getElementById('timer');
        this.healthBarFillEl = document.getElementById('healthBarFill');
        this.gameOverMenuEl = document.getElementById('gameOverMenu');
        this.nextLevelEl = document.getElementById('nextLevel');
        this.towersContainerEL = document.getElementById('towersContainer');
        this.towersEl = document.getElementById('towers');
        this.SpeedUpEl = document.getElementById('SpeedUp');


        this.mainMenuEl = document.getElementById('mainMenu');
        this.pauseMenuEl = document.getElementById('pauseMenu');
        this.loadingScreenEl = document.getElementById('loadingScreen');
        this.playBtnEl = document.getElementById("playBtn");
        this.startBtnEl = document.getElementById("startBtn");
        this.resumeBtnEl = document.getElementById("resumeBtn");
        this.quitBtnEl = document.getElementById("quitBtn");
        this.playAgainBtnEl = document.getElementById('playAgainBtn');
        this.quitFromGameOverBtnEL = document.getElementById('quitFromGameOverBtn');
        this.nextLevelBtnEl = document.getElementById('nextLevelBtn');
        this.tryAgainBtnEl = document.getElementById('tryAgainBtn');
        this.restartBtnEl = document.getElementById('restartBtn');
        this.NormalSpeedBtnEl = document.getElementById("NormalSpeedBtn");
        this.FastSpeedBtnEl = document.getElementById("FastSpeedBtn");

        //SystemStats
        this.SystemStatsEl = document.getElementById('SystemStats');


        this.setupEventListener();
    }
    setupEventListener(){
        this.playBtnEl?.addEventListener('click', () => this.events.emit(EVENTS.GAME_CHOOSE_TOWER));
        this.startBtnEl.addEventListener('click', () => this.events.emit(EVENTS.GAME_START));
        this.resumeBtnEl?.addEventListener('click', () => this.events.emit(EVENTS.GAME_RESUME));
        this.quitBtnEl?.addEventListener('click', () => this.events.emit(EVENTS.GAME_RETURN_TO_MENU));
        this.playAgainBtnEl?.addEventListener('click', () => this.events.emit(EVENTS.GAME_CHOOSE_TOWER));
        this.quitFromGameOverBtnEL.addEventListener('click', () => this.events.emit(EVENTS.GAME_RETURN_TO_MENU));
        this.nextLevelBtnEl.addEventListener('click', () => this.events.emit(EVENTS.GAME_NEXT_LEVEL));
        this.tryAgainBtnEl.addEventListener('click', () => this.events.emit(EVENTS.GAME_CHOOSE_TOWER));
        this.restartBtnEl.addEventListener('click', () => this.events.emit(EVENTS.GAME_CHOOSE_TOWER));
        this.NormalSpeedBtnEl.addEventListener('click', () => this.events.emit(EVENTS.SPEEDUP_OFF));
        this.FastSpeedBtnEl.addEventListener('click', () => this.events.emit(EVENTS.SPEEDUP_ON));
        
        [this.playBtnEl, this.resumeBtnEl, this.quitBtnEl, this.playAgainBtnEl, this.quitFromGameOverBtnEL, this.tryAgainBtnEl].forEach(btn => {
            btn?.addEventListener('mouseenter' , () => this.events.emit(EVENTS.SOUND, 'button_hover'));
        })
    }
    hideAllPanels(){
        [this.mainMenuEl, this.pauseMenuEl, this.loadingScreenEl, this.gameOverMenuEl, this.nextLevelEl].forEach(p => p?.classList.remove('active'));
        this.towersContainerEL.style.display = 'none';
    }
    showPanel(panelId){
        this.hideAllPanels();
        this[`${panelId}El`]?.classList.add('active');
        
    }
    showTowers(){
        if(this.towersContainerEL){ this.towersContainerEL.style.display = 'flex';
        this.towersContainerEL.style.opacity = '0.9';}
    }
    showHUD(){
        
        if(this.hudEl) this.hudEl.style.display = 'block';
        if(this.SpeedUpEl) this.SpeedUpEl.style.display = 'flex';
    }
    hideHUD(){
        
        if(this.hudEl) this.hudEl.style.display = 'none';
    }
    updateTimer(time){
        if(!this.timerEl) return;
        const mins = Math.floor(time/60);
        const secs = Math.floor(time%60);
        this.timerEl.textContent = `${mins}:${String(secs).padStart(2, '0')}`;
    }
    updateHealthBar(health, maxHealth){
        if(!this.healthBarFillEl) return;
        const pct = Math.max(0, health/maxHealth);
        this.healthBarFillEl.style.setProperty('--health-pct', pct);
    }
    renderStats() {
        this.SystemStatsEl.innerHTML = System.map(stat => `
            <div class="stat-row">
            <span class="stat-label">${stat.label}:</span>
            <span class="stat-value" id="${stat.key}Value">${stat.value}  </span>
            </div>
        `).join('');
    }
    updateStats(values){
        System.forEach((stat, i) => {
            const el = document.getElementById(`${stat.key}Value`);
            if(!el) return;

            const value = values[i];
            el.textContent = value;

            const percent = (value / stat.max) * 100;
            el.classList.remove('medium', 'low');
            if (percent <= 25) {
                el.classList.add('low');
            } else if (percent <= 50) {
                el.classList.add('medium');
            }
            
        });
        // else stays default green
    }
    renderTowerCards(){
        this.towersEl.innerHTML = "";

        for (const type in tower) {
        const data = tower[type];
        const card = document.createElement("div");
        card.className = "tower-card";
        card.dataset.type = type;

        card.innerHTML = `
            <img src="images/${data.image}.png" alt="${data.name}" draggable="false">
            <div class="info">
            <strong>${data.name}</strong>
            
            </div>
        `;
        card.draggable = true;
        card.addEventListener("dragstart", (e) => {
            e.dataTransfer.setData("text/plain", type);
            e.dataTransfer.effectAllowed = "copy";
            //this.towersContainerEL.style.display = 'none';
            this.towersContainerEL.style.opacity = '0.1';
            //this.towersContainerEL.style.pointerEvents = 'none';
            e.dataTransfer.setDragImage(this.emptyDragImage, 0, 0);
            this.dragDropManager.startDrag(type);
        });
        card.addEventListener("dragend", () => {
            this.towersContainerEL.style.opacity = '0.9';
            //this.towersContainerEL.style.pointerEvents = '';
            this.dragDropManager.endDrag();
        });
        this.towersEl.appendChild(card);
        }
        
        /*selectTower(type) {
            this.selectedType = type;

            // update visual selection state
            this.container.querySelectorAll(".tower-card").forEach(card => {
                card.classList.toggle("selected", card.dataset.type === type);
            });

            this.onSelect(type); // notify game logic
        }*/
    }
    
}