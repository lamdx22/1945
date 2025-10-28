var Game = require('Game');
var PoolCoin = require('PoolCoin');
var AudioEngine = require('AudioEngine');
cc.Class({
    extends: cc.Component,

    properties: {
        xoay: cc.Node,
        sprite: cc.Sprite,

    },
    onCollisionEnter: function (other, self) {
        AudioEngine.instance.playContinue();
        if (this.type == 4) {

        } else {
            Game.instance.typeBullet++;
            Game.instance.playerMoveScript.playerScript.timeNormal -= 0.1;
            Game.instance.playerMoveScript.playerScript.speedNormal += 1;
            if (Game.instance.typeBullet >= 5) {
                Game.instance.typeBulletImg = 4;
                Game.instance.playerMoveScript.playerScript.timeNormal = 0.5;
                Game.instance.playerMoveScript.playerScript.speedNormal = 30;
                Game.instance.isClassic = false;
            }
            if (Game.instance.typeBullet == 6) {
                Game.instance.playerMoveScript.playerScript.upgradePlayer();
            }
        }
        PoolCoin.instance.destroyObject(self.node);

    },

    setData(x, y) {
        // this.type = 1;
        // this.node.x = x;
        // this.node.y = y;
        // var self = this;
        // this.xoay.active = false;
        // if (this.anims == null) {
        //     this.anims = this.getComponent(cc.Animation);
        // }
        // this.animState = this.anims.play('coin');
        // this.node.setScale(0.5);
        // cc.tween(this.node).to(0.3, { position: cc.v2(x + cc.randomBetween(-80, 80), y + cc.randomBetween(-80, 80)) }, { easing: 'quintOut' })
        //     .to(1, { position: cc.v2(cc.view.getFrameSize().width + Game.instance.coinIcon.x, cc.view.getFrameSize().height + Game.instance.coinIcon.y) }, { easing: 'linear' }).call(() => {
        //         PoolCoin.instance.destroyObject(self.node);
        //     }).start();
    },
    setData2(type, x, y) {
        this.node.x = x;
        this.node.y = y;
        var self = this;
        this.xoay.active = true;
        this.type = type;
        // if (this.anims == null) {
        //     this.anims = this.getComponent(cc.Animation);
        // }
        // this.animState = this.anims.play('coin' + type);
        // this.node.setScale(1.3);
        var rand = cc.randomBetween(0, 3);
        this.node.scale = 2.5;
        this.node.angle = 0;
        if (type == 3) {
            rand = 4;
            this.xoay.active = false;
            if (Game.instance._w > Game.instance._h) {
                this.node.scale = 1.5;
            } else {
                this.node.scale = 2.5;
            }
        }
        if (type == 4) {
            rand = 5;
            this.xoay.active = false;
            var scl = cc.randomBetween(2.5, 4);
            this.node.scale = scl;
            this.node.angle = cc.randomBetween(10, 360);
        }
        this.sprite.spriteFrame = Game.instance.enemyManagerScript.img[rand];
        var dst = cc.randomBetween(-50, 50);

        cc.tween(this.node).to(0.3, { position: cc.v2(x + dst, y + cc.randomBetween(0, 120)) }, { easing: 'quintOut' })
            .call(() => {
            }).start();
    },

    start() {

    },
    update(delta) {
        if (!Game.instance.isDown) return;
        var kc = cc.distancePoint(this.node.x, this.node.y, Game.instance.player.x, Game.instance.player.y);
        if (kc < 300) {
            if (this.node.x < Game.instance.player.x) {
                this.node.x += 10;
            } else {
                this.node.x -= 10;
            }

            if (this.node.y < Game.instance.player.y) {
                this.node.y += 10;
            } else {
                this.node.y -= 10;
            }
        } else {
            this.node.y -= 5;
            if (this.node.y < 0) {
                this.state = -1;
                PoolCoin.instance.destroyObject(this.node);
            }
        }
    }
});
