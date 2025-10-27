var PoolPlayerBullet = require('PoolPlayerBullet');
var PoolExplosion = require('PoolExplosion');
var PoolEnemyBullet = require('PoolEnemyBullet');
var Game = require('Game');
cc.Class({
    extends: cc.Component,

    properties: {
        // anim: sp.Skeleton,
        // posDan: cc.Node
    },
    start() {

    },
    onStart() {
        // this.blood = 9999;
        // this.default_blood = this.blood;
        // this.ready = false;
        // this._scale = 1;
        // this._kc = 650;
        // this.defaultY = 0;
        // this.onScale();
        // this.node.isBoss = true;
        // this.state = 0;
        // this.node.y = cc.view.getFrameSize().height * 2 + 600;
        // var self = this;
        // this.tweenStart = cc.tween(this.node).to(0.5, { position: cc.v2(this.node.x, this.defaultY) }, { easing: 'fade' }).call(() => {
        //     self.moveBoss();
        // }).start();
        // this.behit = false;
        // this.timebullet = 0;
        // this.bulletype = 0;
    },

    onHitDamage() {
        // if (this.behit) return;
        // this.behit = true;
        // var self = this;
        // this.anim.setAnimation(0, "beHit_Final", true);
        // this.scheduleOnce(() => {
        //     self.behit = false;
        //     self.anim.setAnimation(0, "idle_Final", true);
        // }, 0.6);

    },

    moveBoss() {
        // if (this.tweenHT) this.tweenHT.stop();
        // var self = this;
        // this.tweenHT = cc.tween(this.node)
        //     .to(2, { x: cc.view.getFrameSize().width - 150 })
        //     .to(2, { x: cc.view.getFrameSize().width })
        //     .to(2, { x: cc.view.getFrameSize().width + 150, }).to(2, { x: cc.view.getFrameSize().width }).call(() => {
        //         self.moveBoss();
        //     }).start();
    },
    onScale() {
        // this.w = cc.view.getFrameSize().width;
        // if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
        //     this._scale = 1;
        //     this.defaultY = cc.view.getFrameSize().height * 2 - 200;
        // } else {
        //     this._scale = 1.5;
        //     this.defaultY = cc.view.getFrameSize().height * 2 - 400;
        // }
        // this.node.x = this.w;
        // this.node.y = this.defaultY;
        // this.node.setScale(this._scale);
    },
    onCollisionEnter: function (other, self) {
        if (other.node.name === 'bullet4') {
            //bullet
            PoolPlayerBullet.instance.destroyObject(other.node);
            var bullet_enemy = PoolExplosion.instance.getObject();
            if (bullet_enemy) {
                bullet_enemy.getComponent('explosion').setData(0, other.node.x, other.node.y + 1.6 * other.node.getContentSize().height);
            }
            this.blood -= 5;
            if (this.blood <= 2000) {
                this.blood = 2000;
                this.state = -1;
                var bullet_enemy1 = PoolExplosion.instance.getObject();
                if (bullet_enemy1) {
                    bullet_enemy1.getComponent('explosion').setData(2, this.node.x, this.node.y);
                }

                var bullet_enemy2 = PoolExplosion.instance.getObject();
                if (bullet_enemy2) {
                    bullet_enemy2.getComponent('explosion').setData(2, this.node.x + 100, this.node.y + 200);
                }
                var bullet_enemy3 = PoolExplosion.instance.getObject();
                if (bullet_enemy3) {
                    bullet_enemy3.getComponent('explosion').setData(2, this.node.x - 100, this.node.y + 400);
                }
                Game.instance.audioEngineScript.playphaocaoxa();
                Game.instance.showEndGame();
                this.node.active = false;
            }
        }
    },


    attack() {
        var self = this;
        this.anim.setAnimation(0, "attack_1", false);
        cc.tween(this.node)
            .to(0.5, { angle: 13 })
            .start();
        this.scheduleOnce(() => {
            self.anim.setAnimation(0, "idle", true);
            cc.tween(self.node)
                .to(0.5, { angle: 0 })
                .start();
        }, 2);
    },
    create_bullet_skill() {
        var self = this;
        cc.tween(this.node)
            .to(0.5, { angle: -30 })
            .start();
        this.anim.setAnimation(0, "attack_2", true);
        this.scheduleOnce(() => {
            self.anim.setAnimation(0, "idle", true);
            cc.tween(self.node)
                .to(0.5, { angle: 0 })
                .start();
        }, 1.7);
        this.schedule(function () {
            var x1, y1;
            var cnt = 3;
            var pos = this.posDan.parent.convertToWorldSpaceAR(this.posDan.position);
            for (var i = 0; i < cnt; i++) {
                y1 = pos.y + 2000 * Math.sin(2 * Math.PI / 360 * i * (60 / cnt) - Math.PI / 8 - Math.PI / 180 * 6);
                x1 = pos.x + 2000 * Math.cos(2 * Math.PI / 360 * i * (60 / cnt) - Math.PI / 8 - Math.PI / 180 * 6);
                let bl = null;
                var dx = x1 - pos.x;
                var dy = y1 - pos.y;
                var angle = Math.atan2(dy, dx) * 180 / Math.PI;
                bl = PoolEnemyBullet.instance.getObject();
                bl.getComponent('bulletEnemy').setDataBoss(pos.x, pos.y, (x1 - this.node.x) / 160, (y1 - this.node.y) / 160, angle);
            }
        }, 0.4, 2, 0);
    },
    onResize() {
        if (this.tweenStart) this.tweenStart.stop();
        this.onScale();
    },
    update(dt) {
        // if (this.w != cc.view.getFrameSize().width) this.onScale();
        // this.timebullet += 0.1;
        // if (this.timebullet > 20 && this.bulletype < 1) {
        //     this.create_bullet_skill();
        //     this.bulletype++;
        // }

        // if (this.timebullet > 40 && this.bulletype < 2) {
        //     this.attack();
        //     this.bulletype = 0;
        //     this.timebullet = 0;
        // }
    }
});
