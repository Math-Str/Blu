"use strict";

const os = require("os");
const crypto = require("crypto");

class Bot {
    constructor() {
        this.name = "SecureBot";
        this.version = "1.0.0";
        this.startedAt = new Date();
        this.active = true;
    }

    status() {
        return {
            name: this.name,
            version: this.version,
            active: this.active,
            uptime: Math.floor(process.uptime()),
            platform: os.platform(),
            timestamp: new Date().toISOString()
        };
    }

    generateToken() {
        return crypto.randomBytes(32).toString("hex");
    }

    stop() {
        this.active = false;
        console.log("Bot desligado.");
    }

    start() {
        if (!this.active) return;

        console.log(`${this.name} iniciado.`);
        console.log(this.status());
    }
}

const bot = new Bot();

bot.start();
