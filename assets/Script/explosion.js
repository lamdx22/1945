var PoolExplosion = require('PoolExplosion');
cc.Class({
    extends: cc.Component,

    setData(type, x, y) {
        if (this.anims == null) {
            this.anims = this.getComponent(cc.Animation);
        }
        if (type == 0) {
            this.anims.play('explosion');
            this.node.setScale(2);
        } else if (type == 2) {
            this.anims.play('explosion2');
            this.node.setScale(6);
        } else if (type == 3) {
            this.anims.play('explosion3');
            this.node.setScale(1.2);
        }else {
            this.anims.play('explosion2');
            this.node.setScale(4);
        }
        this.anims.on('finished', this.onFinished, this);
        this.node.x = x;
        this.node.y = y;

    },

    onFinished() {
        PoolExplosion.instance.destroyObject(this.node);
    }

    // update (dt) {},
});
