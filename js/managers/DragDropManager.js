export class DragDropManager {
    constructor() {
        this.active = false;
        this.towerType = null;
        this.col = null;
        this.row = null;
        this.valid = false;
    }

    startDrag(towerType) {
        this.active = true;
        this.towerType = towerType;
    }

    updateHover(col, row, valid) {
        this.col = col;
        this.row = row;
        this.valid = valid;
    }

    endDrag() {
        this.active = false;
        this.towerType = null;
        this.col = null;
        this.row = null;
        this.valid = false;
    }
}