export class Projectile {
    constructor() {
        this.active = false;
        this.x = 0;
        this.y = 0;
        this.target = {};       // reference to the enemy
        this.damage = 0;
        this.speed = 0;
        this.spriteConfig = {}; // { sheet, frameWidth, frameHeight, frameCount }
        this.currentFrame = 0;
        this.elapsed = 0;
        this.frameDuration = 0;
    }

    spawn(x, y, target, damage, spriteConfig, speed = 400) {
        this.x = x;
        this.y = y;
        this.target = target;
        this.damage = damage;
        this.speed = speed;
        this.spriteConfig = spriteConfig;
        this.currentFrame = 0;
        this.elapsed = 0;
        this.frameDuration = 0.05;
        this.active = true;
        this.hasHit = false;
        this.angle = this.computeAngle();

        this.lifetime = 0;
        this.maxLifetime = 1.5;

        // initial angle, for rotating the sprite to face travel direction
        //this.angle = this.computeAngle();
    }

    computeAngle() {
        if (!this.target || !this.target.active) return this.angle ?? 0;
        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;
        return Math.atan2(dy, dx);
    }

    update(dt) {
        if (!this.active) return;

        this.lifetime += dt;
        if (this.lifetime >= this.maxLifetime) {
            this.active = false; // force despawn, prevents infinite flight
            return;
        }

        // if target is gone/dead, just despawn immediately rather than fly forever
        if (!this.target || !this.target.active) {
            this.active = false;
            return;
        }

        this.angle = this.computeAngle();

        const moveDist = this.speed * dt;
        this.x += Math.cos(this.angle) * moveDist;
        this.y += Math.sin(this.angle) * moveDist;

        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance <= moveDist) {
            this.hitTarget();
        }
        this.elapsed += dt;
        if (this.elapsed >= this.frameDuration) {
            this.elapsed -= this.frameDuration;
            this.currentFrame = (this.currentFrame + 1) % this.spriteConfig.frameCount;
        }
    }

    hitTarget() {
        if (this.target && this.target.active) {
            this.target.takeDamage(this.damage);
        }
        this.active = false;
        this.hasHit = true;
    }

    reset() {
        this.active = false;
        this.target = null;
        this.hasHit = false;
    }
}