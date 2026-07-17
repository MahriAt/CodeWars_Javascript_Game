export class WaveManager {
    constructor(spawner, waves) {
        this.spawner = spawner;
        this.defaultWaves = waves
        this.waves = waves;
        this.currentWaveIndex = 0;
    }

    startNextWave() {
        console.log(this.waves[this.currentWaveIndex]);
        if (this.currentWaveIndex >= this.waves.length) {
            return false; // no more waves
        }
        const waveConfig = this.waves[this.currentWaveIndex];
        this.spawner.spawnWave(waveConfig);
        this.currentWaveIndex++;
        return true;
    }

    allWavesSpawned() {
        return this.currentWaveIndex >= this.waves.length;
    }

    reset() {
        //this.waves = this.defaultWaves;
        this.currentWaveIndex = 0;
    }
    updateWaves(newWave){
        this.waves = newWave;
    }
}