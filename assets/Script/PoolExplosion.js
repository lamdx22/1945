var PoolExplosion = cc.Class({
    extends: cc.Component,

    properties: {
        explosionPrefab: cc.Prefab
    },

    statics: {
        instance: null,
    },

    onLoad() {
        PoolExplosion.instance = this;
        this.explosionPool = new cc.NodePool();
        let initCount = 5;
        for (let i = 0; i < initCount; ++i) {
            let bullet = cc.instantiate(this.explosionPrefab); // create node instance
            this.explosionPool.put(bullet); // populate your pool with put method
        }
    },

    getObject() {
        var bl;
        if (this.explosionPool.size() > 0) { // use size method to check if there're nodes available in the pool
            bl = this.explosionPool.get();
        } else { // if not enough node in the pool, we call cc.instantiate to create node
            bl = cc.instantiate(this.explosionPrefab);
        }
        bl.parent = this.node; // add new enemy node to the node tree
        return bl;
    },

    destroyObject(bl) {
        this.explosionPool.put(bl);
    }

    // update (dt) {},
});