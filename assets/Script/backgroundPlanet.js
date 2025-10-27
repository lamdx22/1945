var Game = require('Game');
cc.Class({
    extends: cc.Component,

    properties: {
        speedY: 0
    },

    update(dt) {
        this.node.y -= (Game.instance.speedBG + this.speedY) * Game.instance.constTimeScale;
        if (this.node.y <= 0) {
            this.node.y = 3800;
        }
    },
});
