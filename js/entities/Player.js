

export class Player{
    constructor(uiManager){
        this.gold = 100;
        this.level = 1;

        this.uiManager = uiManager;
    }
    getCoins(amount){
        this.gold += amount;
    }
    buyTowers(amount){
        this.gold -= amount;
        this.displayGold();
    }
    displayGold(){
        this.uiManager.updateCoins(this.gold);
    }
}