var PoolEnemyBullet = require('PoolEnemyBullet');
var Game = require('Game');
cc.Class({
    extends: cc.Component,

    properties: {
        sprite: cc.Sprite,
    },

    setData(x, y, fromBoss = false) {
        this.speedY = 10;
        this.node.x = x;
        this.node.y = y;
        this.ready = true;
        this.node.angle = 0;
        this.fromBoss = fromBoss;
        this.sprite.spriteFrame = Game.instance.spriteBullet[0];
        if (Game.instance._w > Game.instance._h) {
            this.node.scaleX = 1.8;
            this.node.scaleY = 1.6;
        } else {
            this.node.scaleY = 2;
            this.node.scaleX = 2.8;
        }
    },

    setData2(x, y, speedX, speedY) {
        this.speedY = speedY;
        this.node.x = x;
        this.node.y = y;
        this.ready = true;
        this.node.angle = -90;
        this.fromBoss = false;
        this.sprite.spriteFrame = Game.instance.spriteBullet[2];
        if (Game.instance._w > Game.instance._h) {
            this.node.scale = 1.4;
        } else {
            this.node.scaleY = 1.6;
        }
    },

    setDataBoss(x, y, speedY, speedX, angle) {
        this.speedY = speedY;
        this.speedX = speedX;
        this.node.x = x;
        this.node.y = y;
        this.node.angle = angle;
        this.ready = true;
        this.fromBoss = true;
        this.sprite.spriteFrame = Game.instance.spriteBullet[1];
        this.node.scale = 1.5;
    },

    update(dt) {
        if (this.ready) {
            if (this.fromBoss) {
                this.node.x += this.speedX;
                this.node.y -= this.speedY;
            } else {
                this.node.y -= this.speedY;
            }
            if (this.node.y <= -100) {
                PoolEnemyBullet.instance.destroyObject(this.node);
            }
        }
    },
});
