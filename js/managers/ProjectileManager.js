import { Projectile } from "../entities/Projectile.js";
import { ObjectPooler } from "../utils/ObjectPooler.js";

export class ProjectileManager {
    constructor() {
        this.pool = new ObjectPooler(() => new Projectile(), 30, "projectile");
    }

    spawn(x, y, target, damage, spriteConfig, speed) {
        const projectile = this.pool.get();
        projectile.spawn(x, y, target, damage, spriteConfig, speed);
        //console.log("projectile spawned at", x, y, "config:", spriteConfig);
        return projectile;
    }

    update(dt) {
        this.pool.updateAll(dt);
    }

    getActive() {
        return this.pool.active;
    }
}