var PoolExplosion = require('PoolExplosion');
var PoolEnemyBullet = require('PoolEnemyBullet');
var AudioEngine = require('AudioEngine');
var Game = require('Game');
cc.Class({
    extends: cc.Component,
    onCollisionEnter: function (other, self) {
        if (this.isOvelaps) return;
        if (other.node.name === 'enemy') {
            if (!other.getComponent('Enemy').isAttack) return;
            other.getComponent('Enemy').kill();
        }
        self.node.active = false;
        AudioEngine.instance.playBossDie();
        Game.instance.numberPlayer++;
        if (other.node.name === 'bullet7')
            PoolEnemyBullet.instance.destroyObject(other.node);
        var bullet_enemy = PoolExplosion.instance.getObject();
        if (bullet_enemy) {
            bullet_enemy.getComponent('explosion').setData(2, self.node.x + cc.view.getFrameSize().width, self.node.y + cc.view.getFrameSize().height);
        }
        this.isOvelaps = true;
        if (Game.instance.typeVersion == 2) {
            if (Game.instance.numberPlayer >= 3) Game.instance.startPlayer();
        }
    },
    properties: {

    },
    start() {
        this.isOvelaps = false;
    },
});
