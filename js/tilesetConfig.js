export const tilesetConfig = {
  frameSize: 32,
  tiles: {
    // name: { col, row }
    grass:      { col: 0, row: 3 },
    grassAlt:   { col: 1, row: 0 },
    flowers:    { col: 4, row: 0 },
    flowersAlt: { col: 5, row: 0 },

    road:       { col: 0, row: 5 },
    roadAlt:    { col: 1, row: 4 },
  }
};

export function getTileSourceRect(tileName) {
  const tile = tilesetConfig.tiles[tileName];
  if (!tile) {
    console.warn(`Unknown tile: ${tileName}`);
    return null;
  }
  return {
    sx: tile.col * tilesetConfig.frameSize,
    sy: tile.row * tilesetConfig.frameSize,
    sWidth: tilesetConfig.frameSize,
    sHeight: tilesetConfig.frameSize,
  };
}