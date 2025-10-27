
var PoolCoin = cc.Class({
    extends: cc.Component,

    properties: {
        coinPrefab: cc.Prefab
    },

    statics: {
        instance: null,
    },

    onLoad() {
        PoolCoin.instance = this;
        this.coinPool = new cc.NodePool();
        let initCount = 5;
        for (let i = 0; i < initCount; ++i) {
            let bullet = cc.instantiate(this.coinPrefab); // create node instance
            this.coinPool.put(bullet); // populate your pool with put method
        }
    },

    getObject() {
        var bl;
        if (this.coinPool.size() > 0) { // use size method to check if there're nodes available in the pool
            bl = this.coinPool.get();
        } else { // if not enough node in the pool, we call cc.instantiate to create node
            bl = cc.instantiate(this.coinPrefab);
        }
        bl.parent = this.node; // add new enemy node to the node tree
        return bl;
    },

    destroyObject(bl) {
        this.coinPool.put(bl);
    }

});
