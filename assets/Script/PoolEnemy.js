var PoolEnemy = cc.Class({
    extends: cc.Component,

    properties: {
        enemy1Prefab: cc.Prefab,
        enemy2Prefab: cc.Prefab,
        enemy3Prefab: cc.Prefab,
        enemy4Prefab: cc.Prefab,
        enemy5Prefab: cc.Prefab,
    },

    statics: {
        instance: null,
    },

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.allObjects = [];
        PoolEnemy.instance = this;
        this.enemy1Pool = new cc.NodePool();
        this.enemy2Pool = new cc.NodePool();
        this.enemy3Pool = new cc.NodePool();
        this.enemy4Pool = new cc.NodePool();
        this.enemy5Pool = new cc.NodePool();

        let initCount = 5;
        for (let i = 0; i < initCount; ++i) {
            let enemy1 = cc.instantiate(this.enemy1Prefab);
            this.enemy1Pool.put(enemy1);
            this.allObjects.push(enemy1);

            let enemy2 = cc.instantiate(this.enemy2Prefab);
            this.enemy2Pool.put(enemy2);
            this.allObjects.push(enemy2);

            let enemy3 = cc.instantiate(this.enemy3Prefab);
            this.enemy3Pool.put(enemy3);
            this.allObjects.push(enemy3);

            let enemy4 = cc.instantiate(this.enemy4Prefab);
            this.enemy4Pool.put(enemy4);
            this.allObjects.push(enemy4);

            let enemy5 = cc.instantiate(this.enemy5Prefab);
            this.enemy5Pool.put(enemy5);
            this.allObjects.push(enemy5);
        }
    },

    getObject(type) {
        if (type == 1) {
            var e1;
            if (this.enemy1Pool.size() > 0) {
                e1 = this.enemy1Pool.get();
            } else {
                e1 = cc.instantiate(this.enemy1Prefab);
                this.allObjects.push(e1);
            }
            e1.parent = this.node;
            return e1;
        }

        if (type == 2) {
            var e2;
            if (this.enemy2Pool.size() > 0) {
                e2 = this.enemy2Pool.get();
            } else {
                e2 = cc.instantiate(this.enemy2Prefab);
                this.allObjects.push(e2);
            }
            e2.parent = this.node;
            return e2;
        }

        if (type == 3) {
            var e3;
            if (this.enemy3Pool.size() > 0) {
                e3 = this.enemy3Pool.get();
            } else {
                e3 = cc.instantiate(this.enemy3Prefab);
                this.allObjects.push(e3);
            }
            e3.parent = this.node;
            return e3;
        }
        if (type == 4) {
            var e4;
            if (this.enemy4Pool.size() > 0) {
                e4 = this.enemy4Pool.get();
            } else {
                e4 = cc.instantiate(this.enemy4Prefab);
                this.allObjects.push(e4);
            }
            e4.parent = this.node;
            return e4;
        }
        if (type == 5) {
            var e5;
            if (this.enemy5Pool.size() > 0) {
                e5 = this.enemy5Pool.get();
            } else {
                e5 = cc.instantiate(this.enemy5Prefab);
                this.allObjects.push(e5);
            }
            e5.parent = this.node;
            return e5;
        }
        return null;
    },

    destroyObject(bl) {
        if (bl.type == 1)
            this.enemy1Pool.put(bl);
        if (bl.type == 2)
            this.enemy2Pool.put(bl);
        if (bl.type == 3)
            this.enemy3Pool.put(bl);
        if (bl.type == 4)
            this.enemy4Pool.put(bl);
        if (bl.type == 5)
            this.enemy5Pool.put(bl);
    }

    // update (dt) {},
});