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
        this.levelPreviewEl = document.getElementById('LevelPreview');
        this.TowerPreviewEl = document.getElementById('TowerPreview');

        this.coinsEl = document.getElementById('coinsNumber');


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
        this.continueBtnEl = document.getElementById("continueBtn");
        this.backBtnEl = document.getElementById("backBtn");

        //SystemStats
        this.SystemStatsEl = document.getElementById('SystemStats');


        this.setupEventListener();
    }
    setupEventListener(){
        this.playBtnEl?.addEventListener('click', () => this.events.emit(EVENTS.GAME_LEVEL_PREVIEW));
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
        this.continueBtnEl.addEventListener('click', () => this.events.emit(EVENTS.GAME_CHOOSE_TOWER));
        this.backBtnEl.addEventListener('click', () => this.events.emit(EVENTS.GAME_CHOOSE_TOWER));
        
        [this.playBtnEl, this.resumeBtnEl, this.quitBtnEl, this.playAgainBtnEl, this.quitFromGameOverBtnEL, this.tryAgainBtnEl, this.continueBtnEl].forEach(btn => {
            btn?.addEventListener('mouseenter' , () => this.events.emit(EVENTS.SOUND, 'button_hover'));
        })
    }
    hideAllPanels(){
        [this.mainMenuEl, this.pauseMenuEl, this.loadingScreenEl, this.gameOverMenuEl, this.nextLevelEl, this.levelPreviewEl, this.TowerPreviewEl].forEach(p => p?.classList.remove('active'));
        this.towersContainerEL.style.display = 'none';
        this.SpeedUpEl.style.display = 'none';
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
    updateCoins(gold){
        this.coinsEl.innerHTML = "";
        const Coins = document.createElement("p");
        Coins.textContent = gold;
        this.coinsEl.appendChild(Coins);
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
    renderTowerCards(currentLevel){
        this.towersEl.innerHTML = "";

        for (const type in tower) {
        const data = tower[type];
        const card = document.createElement("div");
        card.className = "tower-card";
        card.dataset.type = type;
        
        if(data.unlockLevel > currentLevel){
            card.classList.add('locked');
            card.innerHTML = `
                <div class = "locked-image"><img src="images/locked.png" alt="locked"><p>Locked</p></div>
                <img src="images/${data.image}.png" alt="${data.name}" draggable="false">
                <div class="info">
                <strong>${data.name}</strong>
                <div class = "price-tag"><img src="images/coin.png" alt="coin" id = "price-coin"><p>${data.price}</p></div>
                </div>
            `;
        }   
        else{
            card.innerHTML = `
                <img src="images/${data.image}.png" alt="${data.name}" draggable="false">
                <div class="info">
                <strong>${data.name}</strong>
                <div class = "price-tag"><img src="images/coin.png" alt="coin" id = "price-coin"><p>${data.price}</p></div>
                </div>
            `;
        }
        card.draggable = true;
        card.addEventListener('click', () => {
            this.showPanel('TowerPreview');
            this.TowerContainer = document.getElementById('TowerContainer');
            this.TowerContainer.innerHTML = `
                <div id = "TowerInfoLeft">
                    <img src="images/${data.image}.png" alt="${data.name}">
                </div>
                <div id = "TowerInfoRight">
                    <h2>${data.name}</h2>
                    <p>${data.description}</p>
                    
                    <ul>
                        <li>Damage: ${data.damage}</li>
                        <li>Range: ${data.range}</li>
                        <li>Fire Rate: ${data.fireRate}</li>
                    </ul>
                    <div class="price-tag">
                        <img src="images/coin.png" alt="coin">
                        <p>${data.price}</p>
                    </div>
                </div>
            `;

        })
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
    renderLevelPreview(enemyWave, system, currentLevel){
        this.upcomingEnemiesEl = document.getElementById("upcomingEnemies");
        this.systemProperties = document.getElementById("systemProperties");
        this.upcomingEnemiesEl.innerHTML = '';
        this.systemProperties.innerHTML = '';
        this.levelNum = document.getElementById('levelNum');
        levelNum.textContent = "";
        levelNum.textContent = `Level ${currentLevel}`;
        let enemyInfo = document.createElement('div');
        enemyInfo.className = "enemyInfo";
        //enemyInfo.dataset = "text";
        //this.cpu, this.memory, this.database, this.network, this.appHealth, this.errorRate
        enemyInfo.innerHTML = `
            
            <div style = "display: flex; flex-direction: column;">
                <div id="enemyImg" 
                    style = "
                        display: flex; 
                        flex-direction: row;

                        "></div>
                <span id="enemyType">Enemies: </span>
                <span id="enemyCount">Count: </span>
            </div>
        `;
        this.upcomingEnemiesEl.appendChild(enemyInfo);
        for(const enemy of enemyWave){
            let enemyType = document.getElementById('enemyType');
            let enemyCount = document.getElementById('enemyCount');
            let enemyImg = document.getElementById('enemyImg');
            enemyType.textContent += enemy.type + " ";
            enemyCount.textContent +=  enemy.count +", ";
            let image = document.createElement('div')
            image.innerHTML = `<img src="images/Enemies/${enemy.type}.png" alt="${enemy.type}">`
            enemyImg.appendChild(image);
        }
        


        let systemInfo = document.createElement('div');
        systemInfo.className = "systemInfo";
        //systemInfo.dataset = "text";
        //this.cpu, this.memory, this.database, this.network, this.appHealth, this.errorRate
        systemInfo.innerHTML = `
            <img src="images/castle.png" alt="SystemInfo">
            <div style = "display: flex; flex-direction: column;">
                <span>CPU:  ${system[0]}</span>
                <span>Memory: ${system[1]}</span>
                <span>DataBase Load: ${system[2]}</span>
                <span>Network: ${system[3]}</span>
                <span>Application Health: ${system[4]}</span>
            </div>
        `;
        this.systemProperties.appendChild(systemInfo);
    }
    
}