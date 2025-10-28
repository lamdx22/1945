var PoolPlayerBullet = require('PoolPlayerBullet');
var Game = require('Game');
cc.Class({
    extends: cc.Component,

    properties: {
        damage: 15,
        bullet3: cc.Node,
        bullet4: cc.Node
    },

    setData(type, x, y, speedX, speedY, angle, isRocket, isSkill = false) {
        this.isSkill = isSkill;
        this.speedX = speedX;
        this.speedY = speedY;
        this.damage = 15;
        this.node.x = x;
        this.node.y = y;
        this.node.angle = angle;
        this.beginX = x;
        this.ready = true;
        if (type == 3) {
            this.bullet3.active = true;
            this.bullet4.active = false;
        }
        if (type == 4) {
            this.bullet3.active = false;
            this.bullet4.active = true;
        }
        if (isRocket) {
            this.damage = 25;
        } else {
        }
        if (isSkill) {
            this.damage = 25;
        }
        this.obj = {
            type: type,
            state: 0,
            timeDestroy: 0
        };

        // if (Game.instance.isClassic) {
        //     if (Game.instance._w > Game.instance._h) {
        //         this.node.scale = 2;
        //     } else {
        //         this.node.scale = 3;
        //     }
        // } else {
            if (Game.instance._w > Game.instance._h) {
                this.node.scale = 1.8;
            } else {
                this.node.scale = 2;
            }
        // }

    },
    setData2(type, x, y, speedX, speedY, angle, isRocket, isSkill = false) {
        this.isSkill = isSkill;
        this.speedX = speedX;
        this.speedY = speedY;
        this.damage = 15;
        this.node.x = x;
        this.node.y = y;
        this.node.angle = angle;
        this.beginX = x;
        this.ready = true;
        this.bullet3.active = true;
        this.bullet4.active = false;
        this.node.scale = 0.5;
        this.obj = {
            type: type,
            state: 0,
            timeDestroy: 0
        };
    },
    update(dt) {
        if (this.ready) {
            if (this.isSkill) {
                this.node.x += this.speedX;
                this.node.y += this.speedY;
            } else {
                this.node.y += this.speedY;
                if (Game.instance.isClassic) {
                    this.node.x += this.speedX;
                } else {
                    if (this.speedX > 0) {
                        this.node.x += 8;
                        if (this.node.x > this.beginX + this.speedX) {
                            this.node.x = this.beginX + this.speedX;
                        }
                    } if (this.speedX < 0) {
                        this.node.x -= 8;
                        if (this.node.x < this.beginX + this.speedX) {
                            this.node.x = this.beginX + this.speedX;
                        }
                    }
                }
            }
            if (this.obj.type == 5) {
                this.node.scale += 0.1;
            }
            if (Game.instance.showStore) {
                PoolPlayerBullet.instance.destroyObject(this.node);
            }
            if (this.node.y >= cc.view.getFrameSize().height * 2 + 100) {
                PoolPlayerBullet.instance.destroyObject(this.node);
            }
        }
    },
});
