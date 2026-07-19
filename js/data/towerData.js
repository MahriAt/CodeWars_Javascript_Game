export const tower = {
    Firewall: {
        name: 'Firewall',
        damage: 8,
        height: 50,
        width: 34,
        range: 100,
        fireRate: 1,
        price: 15,
        description: "Temel saldırıları engeller. Düşük maliyet, erken oyun savunması.",
        image: "firewall",
        projectileSpeed: 300,
        attackAnim: {
            sheet: "weaponC",   // separate sheet key for ImageManager
            frameWidth: 8,
            frameHeight: 8,
            frameCount: 6,
        },
         effectiveness: {
            sqlInjector: 1.25,
            trafficSpike: 0.75,
            bruteForcer: 0.75,
        },
    },
    WAF: {
        name: 'WAF',
        damage: 18,
        height: 50,
        width: 34,
        range: 100,
        fireRate: 0.9,
        price: 33,
        description: "SQL Injection ve Web saldırılarına karşı güçlü. Orta maliyet.",
        image: "WAF",
        projectileSpeed: 320,
        attackAnim: {
            sheet: "weaponA",   // separate sheet key for ImageManager
            frameWidth: 12,
            frameHeight: 12,
            frameCount: 6,
        },
        effectiveness: {
            sqlInjector: 1.5,
            memoryLeaker: 0.5,
        },
    },
    RateLimiter : {
        name: 'Rate Limiter',
        damage: 12,
        height: 50,
        width: 34,
        range: 90,
        fireRate: 2.0,
        price: 80,
        description: "DDoS ve bot saldırılarında güçlü. Çok hızlı saldırılarda kritik.",
        image: "RateLimiter",
        projectileSpeed: 350,
        attackAnim: {
            sheet: "weaponB",   // separate sheet key for ImageManager
            frameWidth: 10,
            frameHeight: 10,
            frameCount: 8,
        },
         effectiveness: {
            ddosBot: 1.5,
            bruteForcer: 1.5,
            sqlInjector: 0.75,
        },
    },
    LoadBalancer : {
        name: 'Load Balancer',
        damage: 5,
        height: 50,
        width: 34,
        range: 130,
        fireRate: 1.5,
        price: 100,
        description: "Trafiği dağıtır. Doğrudan yüksek hasar vermez, sistem kapasitesini artırır.",
        image: "LoadBalancer",
        projectileSpeed: 300,
        attackAnim: {
            sheet: "weapon_attack",   // separate sheet key for ImageManager
            frameWidth: 256,
            frameHeight: 256,
            frameCount: 7,
        },
        effectiveness: {
            trafficSpike: 1.25,
            sqlInjector: 0.5,
            bruteForcer: 0.5,
        },
        supportEffect: {
            type: "capacityBoost",
            value: 0.15,
        },
    },
    Cache : {
        name: 'Cache',
        damage: 6,
        height: 50,
        width: 34,
        range: 95,
        fireRate: 1.2,
        price: 60,
        description: "Tekrarlanan trafik yükünü azaltır. Bazı düşmanları yavaşlatır.",
        projectileSpeed: 280,
        image: "Cache",
        attackAnim: {
            sheet: "weapon_attack",   // separate sheet key for ImageManager
            frameWidth: 256,
            frameHeight: 256,
            frameCount: 7,
        },
        effectiveness: {
            ddosBot: 0.75,
        },
        slowAmount: 0.3,
        slowDuration: 1.5,
    },
    Queue : {
        name: 'Queue',
        damage: 7,
        height: 50,
        width: 34,
        range: 100,
        fireRate: 1,
        price: 70,
        description: "Burst trafiği düzenler. Event yoğunluğunu kontrol eder.",
        image: "Queue",
        projectileSpeed: 300,
        attackAnim: {
            sheet: "weapon_attack",   // separate sheet key for ImageManager
            frameWidth: 256,
            frameHeight: 256,
            frameCount: 7,
        },
        effectiveness: {
            raceConditionBug: 1.25,
        },
    },
    CircuitBreaker : {
        name: 'Circuit Breaker',
        damage: 20,
        height: 50,
        width: 34,
        range: 85,
        fireRate: 0.6,
        price: 110,
        description: "Fast attack speed, low damage. Good early game.",
        image: "CircuitBreaker",
        projectileSpeed: 260,
        attackAnim: {
            sheet: "weapon_attack",   // separate sheet key for ImageManager
            frameWidth: 256,
            frameHeight: 256,
            frameCount: 7,
        },
        effectiveness: {
            memoryLeaker: 1.5,
            raceConditionBug: 0.75,
        },
    },


};