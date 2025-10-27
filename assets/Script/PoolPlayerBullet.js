var PoolPlayerBullet = cc.Class({
    extends: cc.Component,

    properties: {
        bulletPrefab: cc.Prefab
    },

    statics: {
        instance: null,
    },

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        PoolPlayerBullet.instance = this;
        this.bulletPool = new cc.NodePool();
        let initCount = 5;
        for (let i = 0; i < initCount; ++i) {
            let bullet = cc.instantiate(this.bulletPrefab); // create node instance
            this.bulletPool.put(bullet); // populate your pool with put method
        }
    },

    getObject() {
        var bl;
        if (this.bulletPool.size() > 0) { // use size method to check if there're nodes available in the pool
            bl = this.bulletPool.get();
        } else { // if not enough node in the pool, we call cc.instantiate to create node
            bl = cc.instantiate(this.bulletPrefab);
        }
        bl.parent = this.node; // add new enemy node to the node tree
        return bl;
    },

    destroyObject(bl) {
        this.bulletPool.put(bl);
    }

    // update (dt) {},
});