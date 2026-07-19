export class Tower {
    constructor(data, col, row, x, y, projectileManager ) {
        this.data = data;
        this.col = col;
        this.row = row;
        this.x = x;
        this.y = y;

        this.range = data.range;
        this.damage = data.damage;
        this.fireRate = data.fireRate; // shots per second
        this.cooldown = 0;
        this.target = null;

        this.isAttacking = false;
        this.attackFrame = 0;
        this.attackElapsed = 0;
        this.attackFrameDuration = 0.08; 
        this.projectileManager = projectileManager;
    }

    update(dt, enemies) {
        this.cooldown -= dt;

        // find target if none, or current target died/out of range
         if (!this.target || !this.target.active || this.target.health <= 0 || !this.isInRange(this.target)) {
            this.target = this.findTarget(enemies);
        }
        //console.log(this.cooldown);

        if (this.target && this.cooldown <= 0) {
            this.shoot(this.target);
            this.cooldown = 1 / this.fireRate;
            
        }
        if (this.isAttacking) {
            this.attackElapsed += dt;
            if (this.attackElapsed >= this.attackFrameDuration) {
                this.attackElapsed -= this.attackFrameDuration;
                this.attackFrame++;

                const totalAttackFrames = this.data.attackAnim.frameCount;
                if (this.attackFrame >= totalAttackFrames) {
                    this.isAttacking = false; // animation finished, back to idle
                    this.attackFrame = 0;
                }
            }
        }
    }

    isInRange(enemy) {
        const dx = enemy.x - this.x;
        const dy = enemy.y - this.y;
        return Math.sqrt(dx * dx + dy * dy) <= this.range;
    }

    findTarget(enemies) {
        let nearest = null;
        let nearestDist = Infinity;

        for (const enemy of enemies) {
            if (!enemy.active || enemy.health <= 0) continue; // skip dead/inactive
            const dx = enemy.x - this.x;
            const dy = enemy.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist <= this.range && dist < nearestDist) {
                nearest = enemy;
                nearestDist = dist;
            }
        }
        return nearest;
    }

    shoot(target) {
        // simplest version: instant damage, no projectile yet
        if (!target.active) return;

        const multiplier = this.data.effectiveness?.[target.type] ?? 1.0;
        const finalDamage = this.damage * multiplier;

        target.takeDamage(this.damage);
        console.log(`Tower hit enemy for ${this.damage}`);
        this.projectileManager.spawn(
            this.x, this.y,
            target,
            finalDamage,
            this.data.attackAnim, // { sheet, frameWidth, frameHeight, frameCount }
            this.data.projectileSpeed ?? 100
        );
        this.isAttacking = true;
        this.attackFrame = 0;
        this.attackElapsed = 0;
    }
}