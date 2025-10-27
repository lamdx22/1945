cc.Class({
    extends: cc.Component,

    properties: {
        particle: cc.ParticleSystem
    },

    onLoad () {
        this.updateParticleArea();
        cc.view.on('canvas-resize', this.updateParticleArea, this);
    },

    updateParticleArea() {
        const size = cc.view.getFrameSize();
        // cc.view.getFrameSize().width;
        // đặt emitter ở trên cùng
        // this.node.y = size.height / 2;
        // điều chỉnh vùng phát theo chiều ngang màn hình
        this.particle.posVar.x = size.width;
        var t = size.width / 2;
        t++;
    },
});