cc.Class({
    extends: cc.Component,

    properties: {
        referenceImages: {
            default: [],
            type: [cc.Sprite]
        },
        sourceImages: {
            default: [],
            type: [cc.SpriteFrame]
        }
    },

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        // for (var i = 0; i < this.referenceImages.length; i++) {
        //     this.referenceImages[i].spriteFrame = this.sourceImages[i];
        // }
    },

    // update (dt) {},
});
