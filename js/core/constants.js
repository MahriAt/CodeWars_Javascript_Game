export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;
export const GRID_SIZE = 40;
export const ASPECT_RATIO = 16/9;
export const CANVAS_MARGIN = 15;
export const ENEMY_DESPAWN_MARGIN = 200;

export const GAME_STATES = {
    MENU: 'menu',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'gameOvere',
    NEXT_LEVEL: 'nextLevel',
    GAME_TOWERS: 'chooseTover',
    GAME_PREVIEW: 'levelpreview',
}

export const ENEMY_SPAWN_MARGIN = 100;
export const ENEMY_SPAWN_INTERVAL = 2;

export const EVENTS = {
    //Audio
    SOUND: 'sound',
    //Game States
    GAME_START: 'game:start',
    GAME_PAUSE: 'game:pause',
    GAME_RESUME: 'game:resume',
    GAME_RETURN_TO_MENU: 'game:returnToMenu',
    GAME_NEXT_LEVEL: 'game:nextlevel',
    GAME_CHOOSE_TOWER: 'game:chooseTower',
    GAME_LEVEL_PREVIEW: 'game:levelpreview',
    //player
    CASTLE_DAMAGED: 'castle:damaged',
    CASTLE_DESTROYED: 'castle:destroyed',
    //enemy
    ENEMY_DAMAGED: 'enemy:damaged',
    ENEMY_DIED: 'enemy:died',

    SPEEDUP_ON: 'speedUp:on',
    SPEEDUP_OFF: 'speedUp:off',

}

export const COLS = GAME_WIDTH / GRID_SIZE;   
export const ROWS = GAME_HEIGHT / GRID_SIZE; 

export const TILE = {
    GRASS: 0,
    PATH: 1,
}
export const tileVisualMap = {
  [TILE.GRASS]: "grass",
  [TILE.PATH]: "road",
};