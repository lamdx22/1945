var PoolPlayerBullet = require('PoolPlayerBullet');
var PoolEnemyBullet = require('PoolEnemyBullet');
var PoolExplosion = require('PoolExplosion');
var Game = require('Game');
var AudioEngine = require('AudioEngine');
var PoolEnemy = require('PoolEnemy');
cc.Class({
    extends: cc.Component,

    properties: {
        haoquang: {
            default: null,
            type: cc.Node
        },
        nhaydo: {
            default: null,
            type: cc.Node
        },
        pl1: cc.Node,
        pl2: cc.Node,
        effectFire: cc.Node,
        set1: cc.Node,
        set2: cc.Node,
        setpos1: cc.Node,
        setpos2: cc.Node
    },

    setAnims(anim, id) {
        if (id === this.idAnims) return;
        this.idAnims = id;
        // this.anim.play(anim);
    },

    onLoad() {
        this.speedNormal = 25;
        this.timeNormal = 1;

        this.default_blood = 30;
        this.blood = this.default_blood;
        this.damage = 100;
        this.isBullet = true;
        this.isReady = false;
        this.idAnims = 0;

        this.create_bullet_time = 0;
        this.create_bullet_skill_time = 0;
        this.timePowerUp = 0;
        this.dt = 50;
        this.isPowerUp = false;
        this.isRocket = false;
        this.isLeft = false;
        this.nhaydo.active = false;
        this.timeLife = 0;
        this.bulletType = 1;
        this.attack1 = false;
        this.attack2 = false;
        this.enemy = null;
        this.timeSet1 = 8;
        this.numSet = 0;
        this.isSet = false;
        this.ratioSet = 1;
        this.isUpgrade = false;
        this.isSet = true;
    },

    init() {
        // this.haoquang.active = true;
        // var self = this;
        // this.scheduleOnce(() => {
        //     self.haoquang.active = false;
        // }, 4);
    },

    update(dt) {
        if (this.attack1 && this.enemy) {
            this.set1.x = this.node.x + this.setpos1.x * this.node.scaleX;
            this.set1.y = this.node.y + this.setpos1.y * this.node.scaleX;
            this.set1.height = cc.distancePoint(this.set1.x, this.set1.y, this.enemy.x, this.enemy.y);
            this.set1.angle = cc.angleBetweenTwoPoint(this.set1.x, this.set1.y, this.enemy.x, this.enemy.y);
        }
        if (this.attack2 && this.enemy) {
            this.set2.x = this.node.x + this.setpos2.x * this.node.scaleX;
            this.set2.y = this.node.y + this.setpos2.y * this.node.scaleX;
            this.set2.height = cc.distancePoint(this.set2.x, this.set2.y, this.enemy.x, this.enemy.y);
            this.set2.angle = cc.angleBetweenTwoPoint(this.set2.x, this.set2.y, this.enemy.x, this.enemy.y);
        }

        if (this.isSet) {
            this.timeSet1 += 0.1;
            if (this.timeSet1 > 15) {
                if (this.numSet < 1) {
                    this.setattack1();
                    this.numSet++;
                }
            }

            if (this.timeSet1 > 30) {
                if (this.numSet < 2) {
                    this.setattack2();
                    this.numSet = 0;
                    this.timeSet1 = 0;
                }
            }
        }
        if (Game.instance.canMovePlayer && !Game.instance.showStore && Game.instance.isDown && Game.instance.canFire) {
            this.create_bullet_time += 0.1;
            if (this.create_bullet_time > this.timeNormal) {
                this.create_bullet_2();
                this.create_bullet_time = 0;
            }
        }
    },

    onCollisionEnter: function (other, self) {
        if (other.node.group === 'Enemy') {
            if (!this.haoquang.active && this.blood > 0) {
                this.lossBlood();
            }

            var enemy = other.getComponent('Enemy');
            if (enemy.isReady)
                enemy.setDie();
        }
        if (other.node.name === 'bullet7') {
            var bullet_enemy = PoolExplosion.instance.getObject();
            if (bullet_enemy) {
                bullet_enemy.getComponent('explosion').setData(0, other.node.x, other.node.y - 0.5 * other.node.getContentSize().height);
            }
            PoolEnemyBullet.instance.destroyObject(other.node);
            if (!this.haoquang.active && this.blood > 0) {
                this.lossBlood();
            }
        }

    },

    lossBlood() {
        var self = this;
        this.nhaydo.active = true;
        this.blood--;
        this.scheduleOnce(() => {
            self.nhaydo.active = false;
        }, 0.2);
        if (this.blood <= 10) {
            this.blood = 10;
        }
        if (this.blood <= 0) {
            Game.instance.showStore = true;
            Game.instance.changeTimeScale(0.2);
            var animState = this.anim.play('explosion2');
            animState.speed = 0.2;
            this.node.setScale(2.5);
            var self = this;
            AudioEngine.instance.playPlayerDie();
            this.scheduleOnce(() => {
                self.active = false;
                Game.instance.changeTimeScale(0.1);
                Game.instance.showEndGame(false);
            }, 2);
        } else {
            // this.haoquang.active = true;
            this.count = 0;
            this.schedule(function () {
                if (self.count % 2 == 0) {
                    self.node.opacity = 255;
                } else {
                    self.node.opacity = 0;
                }
                self.count++;
                if (self.count >= 9) self.node.opacity = 255;
            }, 0.075, 10, 0);
            this.scheduleOnce(() => {
                // self.haoquang.active = false;
            }, 2);
        }
    },

    upgradePlayer() {
        if (this.isUpgrade) return;
        this.isUpgrade = true;
        // this.haoquang.active = true;
        this.timeNormal = 0.5;
        this.speedNormal = 30;
        var self = this;
        // this.pl1.active = true;
        // this.pl2.active = false;
        this.isSet = true;
        AudioEngine.instance.playWin();
        var _scale = 1;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
            _scale = 0.8;
        }
        cc.tween(this.node).to(0.5, { scale: 2 }, { easing: 'quintOut' }).to(0.3, { scale: _scale }, { easing: 'linear' })
            .start();
        this.scheduleOnce(() => {
            // self.haoquang.active = false;
        }, 2);
    },

    create_bullet() {
        var plX = this.node.x;
        var plY = this.node.y + 10;
        var startX = [];
        var startY = [];
        var idImage = [];
        AudioEngine.instance.playBossDie();
        startX = [plX, plX - 20, plX + 20, plX - 40, plX + 40];
        startY = [plY + 100, plY + 60, plY + 60, plY + 30, plY + 30];
        idImage = [3, 3, 3, 3, 3];
        for (var i = 0; i < startX.length; i++) {
            let bl = null;
            bl = PoolPlayerBullet.instance.getObject();
            bl.getComponent('bullet').setData(idImage[i], startX[i], startY[i], 0, this.speedNormal, 0, false);
        }
    },

    create_bullet_2() {
        if (!this.effectFire.active) this.effectFire.active = true;
        var plX = this.node.x;
        var plY = this.node.y + 150;
        var dstX = [0, - 28, 28, - 56, 56, - 84, 84];
        var startY = [plY, plY, plY, plY, plY, plY, plY];
        var startX = [plX, plX, plX, plX, plX, plX, plX];
        var dtX = 50;
        var dtX2 = 80;
        var dy = 100;
        if (Game.instance._w > Game.instance._h) {
            dtX = 40;
            dtX2 = 60;
            dy = 120;
        }
        if (Game.instance.typeBullet == 1) {
            dstX = [0];
            startY = [plY + 10];
            startX = [plX + 0];
        }
        if (Game.instance.typeBullet == 2) {
            dstX = [10, -10, 10, -10];
            startY = [plY + 10, plY + 10, plY + 10, plY + 10];
            startX = [plX + dtX, plX + dtX, plX - dtX, plX - dtX];
        }
        if (Game.instance.typeBullet == 3) {
            dstX = [10, -10, 10, -10];
            startY = [plY + 10, plY + 10, plY + 10, plY + 10];
            startX = [plX + dtX, plX + dtX, plX - dtX, plX - dtX];
        }
        if (Game.instance.typeBullet == 4) {
            dstX = [0, 20, -20, 0, 20, -20];
            startY = [plY + 10, plY + 10, plY + 10, plY + 10, plY + 10, plY + 10];
            startX = [plX + dtX, plX + dtX, plX + dtX, plX - dtX, plX - dtX, plX - dtX];
        }
        if (Game.instance.typeBullet == 5) {
            dstX = [0, 20, -20, 0, 20, -20];
            startY = [plY + 10, plY + 10, plY + 10, plY + 10, plY + 10, plY + 10];
            startX = [plX + dtX, plX + dtX, plX + dtX, plX - dtX, plX - dtX, plX - dtX];
        }
        // if (Game.instance.typeBullet == 6) {
        // dstX = [0, 1.5, -1.5, 3, -3];
        // startY = [plY + 50, plY + 30, plY + 30, plY + 10, plY + 10];
        // startX = [plX, plX, plX, plX, plX];
        // }
        AudioEngine.instance.playBossDie();
        for (var i = 0; i < dstX.length; i++) {
            let bl = null;
            bl = PoolPlayerBullet.instance.getObject();
            bl.getComponent('bullet').setData(Game.instance.typeBulletImg, startX[i], startY[i], dstX[i], this.speedNormal, 0, false);
        }
        if (Game.instance.typeBullet == 6) {
            let bl1 = PoolPlayerBullet.instance.getObject();
            bl1.getComponent('bullet').setData2(5, plX - dtX2, plY - dy, 0, this.speedNormal, 0, false);
            let bl2 = PoolPlayerBullet.instance.getObject();
            bl2.getComponent('bullet').setData2(5, plX + dtX2, plY - dy, 0, this.speedNormal, 0, false);
        }
    },

    create_bullet_skill() {
        var x1, y1;
        var cnt = 12;
        for (var i = 0; i < cnt; i++) {
            y1 = this.node.y + 2000 * Math.cos(2 * Math.PI / 360 * i * (60 / cnt) - Math.PI / 8 - Math.PI / 180 * 6);
            x1 = this.node.x + 2000 * Math.sin(2 * Math.PI / 360 * i * (60 / cnt) - Math.PI / 8 - Math.PI / 180 * 6);
            let bl = null;
            var dx = x1 - this.node.x;
            var dy = y1 - this.node.y;
            var angle = Math.atan2(dy, dx) * 180 / Math.PI - 90;
            bl = PoolPlayerBullet.instance.getObject();
            bl.getComponent('bullet').setData(4, this.node.x, this.node.y, (x1 - this.node.x) / 50, (y1 - this.node.y) / 50, angle, false, true);
        }
    },

    findTarget() {
        this.set1.x = this.node.x + this.setpos1.x * this.node.scaleX;
        this.set1.y = this.node.y + this.setpos1.y * this.node.scaleX;
        if (Game.instance.enemyManagerScript.boss.active) return Game.instance.enemyManagerScript.boss;
        var enemy = null;
        var dem = 0;
        while (enemy == null && dem < 10) {
            var rand = cc.randomBetween(0, PoolEnemy.instance.allObjects.length - 1);
            var _obj = PoolEnemy.instance.allObjects[rand];
            if (_obj.state == 0) {
                var _h = cc.distancePoint(this.set1.x, this.set1.y, _obj.x, _obj.y);
                if (_h < cc.view.getFrameSize().height) {
                    enemy = _obj;
                    break;
                }
            }
            dem++;
        }
        return enemy;
    },

    setattack1() {
        var self = this;
        this.enemy = this.findTarget();
        if (!this.enemy) return;
        AudioEngine.instance.playPlayerDie();
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().health) {
            this.ratioSet = 1 + this.node.scaleX;
        } else {
            this.ratioSet = 1;
        }
        if (!this.effectFire.active) this.effectFire.active = true;
        this.set1.x = this.node.x + this.setpos1.x * this.node.scaleX;
        this.set1.y = this.node.y + this.setpos1.y * this.node.scaleX;
        this.set1.height = cc.distancePoint(this.set1.x, this.set1.y, this.enemy.x, this.enemy.y);
        this.set1.angle = cc.angleBetweenTwoPoint(this.set1.x, this.set1.y, this.enemy.x, this.enemy.y);
        self.set1.active = true;
        this.set1.opacity = 0;
        this.scheduleOnce(() => {
            self.set1.opacity = 255;
        }, 0.01);
        if (this.enemy.isBoss) {
            Game.instance.enemyManagerScript.bossScript.onHitDamage();
        }
        this.attack1 = true;
        this.scheduleOnce(() => {
            self.attack1 = false;
            self.enemy = null;
            self.set1.active = false;
            self.effectFire.active = false;
        }, 0.5);
    },

    setattack2() {
        var self = this;
        this.enemy = this.findTarget();
        if (!this.enemy) return;
        AudioEngine.instance.playPlayerDie();
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().health) {
            this.ratioSet = 1 + this.node.scaleX;
        } else {
            this.ratioSet = 1;
        }
        if (!this.effectFire.active) this.effectFire.active = true;
        this.set2.x = this.node.x + this.setpos2.x * this.node.scaleX;
        this.set2.y = this.node.y + this.setpos2.y * this.node.scaleX;
        this.set2.height = cc.distancePoint(this.set2.x, this.set2.y, this.enemy.x, this.enemy.y);
        this.set2.angle = cc.angleBetweenTwoPoint(this.set2.x, this.set2.y, this.enemy.x, this.enemy.y);
        this.set2.active = true;
        this.scheduleOnce(() => {
            self.set1.opacity = 255;
        }, 0.01);
        if (this.enemy.isBoss) {
            Game.instance.enemyManagerScript.bossScript.onHitDamage();
        }
        this.attack1 = true;
        this.attack2 = true;
        this.scheduleOnce(() => {
            self.attack2 = false;
            self.enemy = null;
            self.set2.active = false;
            self.effectFire.active = false;
        }, 0.5);
    },
});
