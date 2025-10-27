var Game = require('Game');
cc.Class({
    extends: cc.Component,

    properties: {
        player: {
            default: null,
            type: cc.Node
        },
    },

    setPosition(x, y) {
        var dy = 0.4;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
            this.player.setScale(0.6);
            dy = 0.4;
        } else {
            this.player.setScale(1);
        }
        this.player.x = cc.view.getFrameSize().width;
        this.player.y = -100;
        var self = this;
        cc.tween(this.player)
            .to(0.5, { position: cc.v2(cc.view.getFrameSize().width, cc.view.getFrameSize().height * dy + 40) }, { easing: 'fade' })
            // .to(0.2, { position: cc.v2(cc.view.getFrameSize().width, cc.view.getFrameSize().height * 0.4 - 20) }, { easing: 'fade' })
            .to(0.2, { position: cc.v2(cc.view.getFrameSize().width, cc.view.getFrameSize().height * dy) }, { easing: 'fade' })
            .start();
        this.playerScript.init();
    },

    onLoad() {
        this.playerScript = this.player.getComponent('Player');
        this.playerCurX = 0;
        this.playerCurY = 0;
        this.savePlayerX = 0;
        var self = this;
        this.node.on(cc.Node.EventType.TOUCH_END, function (event) {
            self.playerScript.effectFire.active = false;
            if (!Game.instance.showStore) {
                Game.instance.isDown = false;
                // this.playerScript.setAnims('player' + Game.instance.choose, 1);
                // Game.instance.showTapTap();
            }
        }, this);

        this.node.on(cc.Node.EventType.TOUCH_START, function (event) {
            if (Game.instance.showStore) {
                Game.instance.openLinkApp();
                return;
            }
            Game.instance.taptap.active = false;
            Game.instance.isDown = true;
            // Game.instance.hideTapTap();
            if(!Game.instance.isReady){
                // Game.instance.startPlayer();
                Game.instance.isReady = true;
            }
        }, this);

        this.cb = function () {
            if (!Game.instance.showStore) {
                this.playerScript.setAnims('player' + Game.instance.choose, 1);
            }
        }

        this.node.on(cc.Node.EventType.TOUCH_MOVE, function (event) {
            if (Game.instance.canMovePlayer && !Game.instance.showStore) {
                var px = this.player.x;
                this.savePlayerX = px;
                this.player.x = event.getLocationX();
                this.player.y = event.getLocationY();
                if (this.player.x < 0) this.player.x = 0;
                if (this.player.x > 2 * cc.view.getFrameSize().width) this.player.x = 2 * cc.view.getFrameSize().width;
                if (this.player.y < 0) this.player.y = 0;
                if (this.player.y > 2 * cc.view.getFrameSize().height) this.player.y = 2 * cc.view.getFrameSize().height;
                if (this.player.x > this.savePlayerX) {
                } else if (this.player.x < this.savePlayerX) {
                }
                this.unschedule(this.cb);
                this.schedule(this.cb, 0.1, 1, 0);
            }
        }, this);
    },

    onResize() {
        var dy = 0.4;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
            this.player.setScale(0.6);
            dy = 0.4;
        } else {
            this.player.setScale(1);
        }
        this.player.x = cc.view.getFrameSize().width;
        this.player.y = cc.view.getFrameSize().height * dy;
    },
});
