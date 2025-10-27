var Game = require('Game');
cc.Class({
    extends: cc.Component,

    properties: {
        speedY: 1
    },

    onLoad() {
        this.sizeImage = this.getComponent(cc.Sprite).spriteFrame.getOriginalSize().height * this.node.scaleY;
    },

    update(dt) {
        // if (Game.instance.changeSpeedBGtype == 1) {
        //     Game.instance.speedBG -= Game.instance.stepChangeBG;
        //     if (Game.instance.speedBG < Game.instance.defaultSpeedBG) {
        //         Game.instance.speedBG = Game.instance.defaultSpeedBG;
        //         Game.instance.changeSpeedBGtype = 0;
        //     }
        // }
        // if (Game.instance.changeSpeedBGtype == 2) {
        //     Game.instance.speedBG += Game.instance.stepChangeBG;
        //     if (Game.instance.speedBG > Game.instance.defaultSpeedBG) {
        //         Game.instance.speedBG = Game.instance.defaultSpeedBG;
        //         Game.instance.changeSpeedBGtype = 0;
        //     }
        // }
        this.node.y -= Game.instance.speedBG ;
        if (this.node.y <= -this.sizeImage) {
            this.node.y += this.sizeImage;
        }
    },
});