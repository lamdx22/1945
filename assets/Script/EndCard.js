var Game = require("Game");

cc.Class({
    extends: cc.Component,

    properties: {
        girl: cc.Node,
        chim: cc.Node
    },
    start() {
        this.w = 0;
        this.h = 0;
    },
    resize() {
        this.w = Game.instance._w;
        this.h = Game.instance._h;
        if (this.w > this.h) {
            this.girl.scale = 1;
            this.chim.y = 50;
            this.chim.x = -400;
        } else {
            this.chim.y = 0;
            this.chim.x = -300;
            this.girl.scale = 1.2;

        }
    },
    update(dt) {
        if (this.w != Game.instance._w) {
            this.resize();
        }
    }
});
