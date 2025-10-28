var PoolPlayerBullet = require('PoolPlayerBullet');
var PoolEnemyBullet = require('PoolEnemyBullet');
var PoolExplosion = require('PoolExplosion');
var PoolEnemy = require('PoolEnemy');
var Game = require('Game');
var AudioEngine = require('AudioEngine');

cc.Class({
    extends: cc.Component,
    properties: {

    },
    onCollisionEnter: function (other, self) {
        if (other.node.name === 'bullet4' || other.node.name === 'rocket') {
            //bullet
            if (this.node.state != 0) return;
            var bullet_enemy = PoolExplosion.instance.getObject();
            if (bullet_enemy) {
                bullet_enemy.getComponent('explosion').setData(0, other.node.x, other.node.y + cc.randomBetween(6, 8) * 0.1 * other.node.getContentSize().height);
            }
            if (other.node.name === 'bullet4') {
                if (this.canDamaged) {
                    this.obj.blood -= 15;
                }
            }
            if (this.obj.blood > 0) {

            } else {
                Game.instance.countEnemyKilled++;
                if (Game.instance.countEnemyKilled == 1) {
                    this.manager.create_coin2(2, this.node.x, this.node.y);
                }

                if (Game.instance.countEnemyKilled == 5) {
                    this.manager.create_coin2(2, this.node.x, this.node.y);
                }

                if (Game.instance.countEnemyKilled == 10) {
                    this.manager.create_coin2(2, this.node.x, this.node.y);
                }
                if (Game.instance.countEnemyKilled == 15) {
                    this.manager.create_coin2(3, this.node.x, this.node.y);
                }
                var rand = cc.randomBetween(1, 8);
                if (rand == 2)
                    this.manager.create_coin2(4, this.node.x, this.node.y);
                this.setDie();
            }
            PoolPlayerBullet.instance.destroyObject(other.node);
        }
    },

    setData5(manager, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, pointt, destroyComplete) {
        if (this.seq) this.seq.stop();
        if (this.tweenHC) this.tweenHC.stop();
        this.manager = manager;
        this.ENEMY = 5;
        this.ready = true;
        this.isFirst = true;
        this.timeFlip = 0;
        this.flipType = 1;
        this.type = type;
        this.node.type = type;
        this.node.x = x;
        this.node.y = y;
        this.defaultX = x;
        this.defaultY = y;
        this.isReady = true;
        this.dstX = dstX;
        this.dstY = dstY;
        this.node.angle = 0;
        this.canDamaged = true;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) this.speedY = 4;
        else this.speedY = 6.5;
        this.speedX = 1;
        this.isUp = cc.randomBetween(1, 2) == 1 ? false : true;
        var scale = cc.randomBetween(10, 15) * 0.1;
        this.node.setScale(scale);
        var bl = blood;
        this.default_blood = blood;
        this.duration = duration;
        this.node.state = 0;
        this.obj = {
            duration: duration,
            lifeTime: 0,
            blood: bl,
            damage: damage,
            state: 0,
            timeDestroy: 0,
            isBullet: isBullet,
            timeBullet: 0
        };
    },


    setData2(manager, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, pointt, idArr, idInArr, delay, timeBattu, scale) {
        if (this.seq) this.seq.stop();
        if (this.tweenHC) this.tweenHC.stop();
        this.node.opacity = 255;
        this.manager = manager;
        this.ENEMY = 2;
        this.ready = false;
        this.isUp = true;
        this.isFirst = true;
        this.timeFlip = 0;
        this.flipType = 1;
        this.type = type;
        this.node.type = type;
        this.defaultX = x;
        this.defaultY = y;
        this.firstY = y;
        this.y_down = this.defaultY;
        this.speedY = 0.5;


        this.isReady = false;
        this.dstX = dstX;
        this.dstY = dstY;
        this.node.angle = 0;
        this.canDamaged = false;
        this.idArr = idArr;
        this.idInArr = idInArr;
        this.curId = idInArr;
        this.isAttack = isAttack;
        this.scaleEnemy(scale);
        var bl = blood;
        this.default_blood = blood;
        this.duration = duration;
        this.node.state = 0;
        this.obj = {
            duration: duration,
            lifeTime: 0,
            blood: bl,
            damage: damage,
            state: 0,
            timeDestroy: 0,
            isBullet: isBullet,
            timeBullet: 0
        };
        var self = this;
        this.node.opacity = 1;
        this.seq = cc.bezierNamnx(duration, pointt, () => {
            self.ready = true;
            self.node.angle = 0;
            self.actionRotate2();
        }, false, 0);
        this.scheduleOnce(() => {
            self.node.opacity = 255;
            self.node.runAction(self.seq);
        }, delay);

        if (timeBattu) {
            this.scheduleOnce(() => {
                self.isReady = true;
                self.canDamaged = true;
            }, timeBattu);
        }
    },
    actionRotate2() {
        var self = this;
        var arr = this.manager.COMY.position[this.idArr];
        if (!arr || !arr[this.curId]) return;
        this.node.x = arr[this.curId].x;
        this.node.y = arr[this.curId].y;
        this.defaultX = this.node.x;
        this.defaultY = this.node.y;
    },
    scaleEnemy() {
        if (cc.view.getFrameSize().width < cc.view.getFrameSize().height) {
            this.node.setScale(0.6);
        } else {
            this.node.setScale(0.4);
        }
    },

    scaleEnemy(scale) {
        if (cc.view.getFrameSize().width < cc.view.getFrameSize().height) {
            this.node.setScale(scale);
        } else {
            this.node.setScale(scale - 0.15);
        }
    },

    setData3(manager, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, pointt, idArr, idInArr, delay, timeBattu) {
        if (this.seq) this.seq.stop();
        if (this.tweenHC) this.tweenHC.stop();
        this.node.opacity = 255;
        this.manager = manager;
        this.ENEMY = 3;
        this.ready = false;
        this.isUp = true;
        this.isFirst = true;
        this.timeFlip = 0;
        this.flipType = 1;
        this.type = type;
        this.node.type = type;
        this.defaultX = x;
        this.defaultY = y;
        this.firstY = y;
        this.y_down = this.defaultY;
        this.speedY = 0.25;
        this.isReady = false;
        this.dstX = dstX;
        this.dstY = dstY;
        this.node.angle = 0;
        this.canDamaged = false;
        this.idArr = idArr;
        this.idInArr = idInArr;
        this.curId = idInArr;
        this.isAttack = isAttack;
        var bl = blood;
        this.default_blood = blood;
        this.duration = duration;
        this._scale = isBullet;
        this.node.state = 0;
        this.scaleEnemy3();
        this.obj = {
            duration: duration,
            lifeTime: 0,
            blood: bl,
            damage: damage,
            state: 0,
            timeDestroy: 0,
            isBullet: isBullet,
            timeBullet: 0
        };
        var self = this;
        this.seq = cc.bezierNamnx(duration, pointt, () => {
            self.node.angle = damage;
            self.actionRotate();
        }, false, 0);
        this.node.opacity = 1;
        this.scheduleOnce(() => {
            self.node.opacity = 255;
            self.node.runAction(self.seq);
        }, delay);

        if (timeBattu) {
            this.scheduleOnce(() => {
                self.isReady = true;
                self.canDamaged = true;
                self.ready = true;
            }, timeBattu);
        }
    },

    scaleEnemy3() {
        if (cc.view.getFrameSize().width < cc.view.getFrameSize().height) {
            this.node.setScale(this._scale);
        } else {
            this.node.setScale(this._scale - 0.35);
        }
    },

    actionRotate() {
        var self = this;
        var arr = this.manager.COMY.position;
        this.node.x = arr[this.curId].x;
        this.node.y = arr[this.curId].y;
        this.defaultX = this.node.x;
        this.defaultY = this.node.y;
    },

    setData4(manager, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, pointt, idArr, idInArr, delay) {
        if (this.seq) this.seq.stop();
        if (this.tweenHC) this.tweenHC.stop();
        this.node.opacity = 255;
        this.manager = manager;
        this.ENEMY = 4;
        this.ready = false;
        this.isUp = true;
        this.isFirst = true;
        this.timeFlip = 0;
        this.flipType = 1;
        this.type = type;
        this.node.type = type;
        this.defaultX = x;
        this.defaultY = y;
        this.firstY = y;
        this.y_down = this.defaultY;
        this.speedY = 0.25;
        this.isReady = false;
        this.dstX = dstX;
        this.dstY = dstY;
        this.node.angle = 0;
        this.canDamaged = true;
        this.idArr = idArr;
        this.idInArr = idInArr;
        this.curId = idInArr;
        this.isAttack = isAttack;
        this.scaleEnemy4();
        var bl = blood;
        this.default_blood = blood;
        this.node.state = 0;
        this.duration = duration;
        this.obj = {
            duration: duration,
            lifeTime: 0,
            blood: bl,
            damage: damage,
            state: 0,
            timeDestroy: 0,
            isBullet: isBullet,
            timeBullet: 0
        };
        var self = this;
        this.timeRotate = 1;
        this.am = -1;
        this.arr = this.manager.COMY.position[this.idArr];

        if (pointt) {
            this.seq = cc.bezierNamnx(duration, pointt, () => {
                self.isReady = true;
                self.ready = true;
                self.node.angle = 0;
                self.actionRotate4();
            }, false, 0);
            self.node.runAction(self.seq);
        } else {
            this.actionRotate4();
            self.isReady = true;
            self.ready = true;
            self.node.angle = 0;
        }
    },
    actionRotate4() {
        var self = this;
        if (!this.arr || !this.arr[this.curId]) return;
        this.node.x = this.arr[this.curId].x;
        this.node.y = this.arr[this.curId].y;
        var timeRotate = 1.2;
        var am = -1;
        if (this.idArr % 2 == 0) {
            if (this.curId >= this.arr.length - 1) this.curId = 0;
            else this.curId += 1;
        } else {
            timeRotate = 1;
            if (this.curId == 0) this.curId = this.arr.length - 1;
            else this.curId -= 1;
        }
        if (this.curId % 2 == 0) am = 1;
        this.tweenHC = cc.tween(this.node)
            .to(timeRotate, { position: cc.v2(this.arr[this.curId].x, this.arr[this.curId].y) }, { easing: 'fade' })
            .to(0.2, { position: cc.v2(this.arr[this.curId].x, this.arr[this.curId].y + am * 10) }, { easing: 'fade' })
            .to(0.2, { position: cc.v2(this.arr[this.curId].x, this.arr[this.curId].y - am * 10) }, { easing: 'fade' })
            .to(0.2, { position: cc.v2(this.arr[this.curId].x, this.arr[this.curId].y) }, { easing: 'fade' })
            .call(() => {
                self.actionRotate4();
            }).start();
    },

    scaleEnemy4() {
        if (cc.view.getFrameSize().width < cc.view.getFrameSize().height) {
            this.node.setScale(2.2);
        } else {
            this.node.setScale(1.6);
        }
    },

    create_bullet_boss() {
        var rand = cc.randomBetween(1, 20);
        if (rand != 5) return;
        var bullet_enemy = PoolEnemyBullet.instance.getObject();
        if (bullet_enemy) {
            bullet_enemy.getComponent('bulletEnemy').setData(this.node.x, this.node.y);
        }
    },


    create_bullet_skill() {
        var x1, y1;
        var cnt = 3;
        for (var i = 0; i < cnt; i++) {
            y1 = this.node.y + 2000 * Math.sin(2 * Math.PI / 360 * i * (60 / cnt) - Math.PI / 8 - Math.PI / 180 * 6);
            x1 = this.node.x + 2000 * Math.cos(2 * Math.PI / 360 * i * (60 / cnt) - Math.PI / 8 - Math.PI / 180 * 6);
            let bl = null;
            var dx = x1 - this.node.x;
            var dy = y1 - this.node.y;
            var angle = Math.atan2(dy, dx) * 180 / Math.PI - 90;
            bl = PoolEnemyBullet.instance.getObject();
            bl.getComponent('bulletEnemy').setDataBoss(this.node.x, this.node.y, (x1 - this.node.x) / 160, (y1 - this.node.y) / 160, angle);
        }
    },

    kill() {
        this.node.state = -1;
        this.obj.state = -1;
        PoolEnemy.instance.destroyObject(this.node);
        this.manager.dieEnemy++;
        var exp = PoolExplosion.instance.getObject();
        if (exp) {
            exp.getComponent('explosion').setData(this.type == 3 ? 1 : 3, this.node.x, this.node.y);
        }
    },

    setDie() {
        var rand = cc.randomBetween(1, 3);
        if (rand == 1) {
            AudioEngine.instance.playEnemyDie();
        } else if (rand == 2) {
            AudioEngine.instance.playHitBoss();
        } else {
            AudioEngine.instance.playphaocaoxa();
        }
        this.setDieNotSound();
    },

    setDieNotSound() {
        this.kill();
        if (this.manager.isClearEnemy()) {
            this.manager.loadingWave();
        }
    },

    onChangeTimeScale() {
    },

    onResize() {
        if (this.ENEMY == 2) {
            this.scaleEnemy();
            this.manager.positionCoMy();
            if (this.tweenHC) this.tweenHC.stop();
            this.actionRotate2();
            return;
        }

        if (this.ENEMY == 3) {
            this.scaleEnemy3();
            this.manager.positionClassic();
            if (this.tweenHC) this.tweenHC.stop();
            this.actionRotate();
            return;
        }
        if (this.ENEMY == 4) {
            this.scaleEnemy4();
            this.manager.posRotation();
            this.arr = this.manager.COMY.position[this.idArr];
            if (this.tweenHC) this.tweenHC.stop();
            this.actionRotate4();
            return;
        }
        if (this.ENEMY == 5) {
            if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) this.speedY = 4;
            else this.speedY = 6;
            this.node.x = cc.view.getFrameSize().width + this.dstX;
            return;
        }
    },

    update(delta) {
        if (this.ENEMY == 5) {
            if (this.node.state == 0) {
                this.node.y -= this.speedY;
                if (this.isUp) {
                    this.node.x -= this.speedX;
                    if (this.node.x <= cc.view.getFrameSize().width - 300) {
                        this.isUp = false;
                    }
                }
                if (!this.isUp) {
                    this.node.x += this.speedX;
                    if (this.node.x >= cc.view.getFrameSize().width + 300) {
                        this.isUp = true;
                    }
                }
                if (this.node.y < -50) this.setDieNotSound();
            }

        }
        else if (this.ENEMY == 2) {
            // this.obj.timeBullet += 0.1;
            if (this.isUp) {
                this.node.y -= this.speedY;
                if (this.node.y <= this.defaultY - 10) {
                    this.isUp = false;
                }
            }
            if (!this.isUp) {
                this.node.y += this.speedY;
                if (this.node.y >= this.defaultY + 10) {
                    this.isUp = true;
                }
            }

            // if (this.obj.timeBullet > 10) {
            //     this.create_bullet_boss();
            //     this.obj.timeBullet = 0;
            // }
        }
    },
});
