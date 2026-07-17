export const tower = {
    Firewall: {
        name: 'Firewall',
        damage: 2,
        height: 50,
        width: 34,
        range: 400,
        damage: 1,
        fireRate: 1,
        description: "Fast attack speed, low damage. Good early game.",
        image: "firewall",
        attackAnim: {
            sheet: "weapon_attack",   // separate sheet key for ImageManager
            frameWidth: 256,
            frameHeight: 256,
            frameCount: 7,
        },
    },
    WAF: {
        name: 'WAF',
        damage: 2,
        height: 50,
        width: 34,
        range: 68,
        damage: 2,
        fireRate: 1,
        description: "Fast attack speed, low damage. Good early game.",
        image: "WAF",
        attackAnim: {
            sheet: "weapon_attack",   // separate sheet key for ImageManager
            frameWidth: 256,
            frameHeight: 256,
            frameCount: 7,
        },
    }

}