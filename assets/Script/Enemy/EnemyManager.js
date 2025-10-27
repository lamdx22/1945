import CONFIG from "Config";
var PoolEnemy = require('PoolEnemy');
var PoolCoin = require('PoolCoin');
var Game = require('Game');
var EnemyManager = cc.Class({
    extends: cc.Component,

    statics: {
        instance: null,
    },

    properties: {
        img: [cc.SpriteFrame],
        boss: cc.Node
    },

    onLoad() {
        EnemyManager.instance = this;
        this.paddingTop = -40;
        this.time_create = 0;
        this.wave = 2;
        this.dieEnemy = 0;
        this.countEnemy = 0;
        this.typeCoin = -1;
    },

    isClearEnemy() {
        return this.dieEnemy == this.countEnemy;
    },

    create_boss() {
        // Game.instance.playerMoveScript.playerScript.upgradePlayer();
        this.boss.active = true;
        if (!this.bossScript) this.bossScript = this.boss.getComponent('Boss');
        this.bossScript.onStart();
    },

    helicopter() {
        this.countEnemy++;
        var enemy = PoolEnemy.instance.getObject();
        enemy.getComponent('Enemy').setData3(this, -100, 2 * cc.view.getFrameSize().height - 200, 4, true, 0, 0, 300, false, 0, 0, 0, false);
    },
    // positionCoMy() {
    //     var w = cc.view.getFrameSize().width;
    //     var h = cc.view.getFrameSize().height;
    //     var _x = cc.view.getFrameSize().width - 15;
    //     var _y = -130 + cc.view.getFrameSize().height * 2;
    //     var stepX = 90;
    //     var stepY = -90;
    //     if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
    //         _x = cc.view.getFrameSize().width;
    //         _y = -50 + cc.view.getFrameSize().height * 2;
    //         stepX = 65;
    //         stepY = -55;
    //     }
    //     this.COMY = {
    //         position: [[
    //             { x: _x - stepX, y: _y, type: 1 }, { x: _x - 2 * stepX, y: _y, type: 1 }, { x: _x + stepX, y: _y, type: 1 }, { x: _x + 2 * stepX, y: _y, type: 1 },
    //             { x: _x, y: _y + stepY, type: 1 }, { x: _x + stepX, y: _y + stepY, type: 2 }, { x: _x + 2 * stepX, y: _y + stepY, type: 2 }, { x: _x + 3 * stepX, y: _y + stepY, type: 1 }, { x: _x - stepX, y: _y + stepY, type: 2 }, { x: _x - 2 * stepX, y: _y + stepY, type: 2 }, { x: _x - 3 * stepX, y: _y + stepY, type: 1 },
    //             { x: _x, y: _y + 2 * stepY, type: 3 }, { x: _x + stepX, y: _y + 2 * stepY, type: 3 }, { x: _x + 2 * stepX, y: _y + 2 * stepY, type: 2 }, { x: _x + 3 * stepX, y: _y + 2 * stepY, type: 1 }, { x: _x - stepX, y: _y + 2 * stepY, type: 3 }, { x: _x - 2 * stepX, y: _y + 2 * stepY, type: 2 }, { x: _x - 3 * stepX, y: _y + 2 * stepY, type: 1 },
    //             { x: _x, y: _y + 3 * stepY, type: 3 }, { x: _x + stepX, y: _y + 3 * stepY, type: 2 }, { x: _x + 2 * stepX, y: _y + 3 * stepY, type: 2 }, { x: _x + 3 * stepX, y: _y + 3 * stepY, type: 1 }, { x: _x - stepX, y: _y + 3 * stepY, type: 2 }, { x: _x - 2 * stepX, y: _y + 3 * stepY, type: 2 }, { x: _x - 3 * stepX, y: _y + 3 * stepY, type: 1 },
    //             { x: _x, y: _y + 4 * stepY, type: 3 }, { x: _x + stepX, y: _y + 4 * stepY, type: 2 }, { x: _x + 2 * stepX, y: _y + 4 * stepY, type: 1 }, { x: _x - stepX, y: _y + 4 * stepY, type: 2 }, { x: _x - 2 * stepX, y: _y + 4 * stepY, type: 1 },
    //             { x: _x, y: _y + 5 * stepY, type: 2 }, { x: _x + stepX, y: _y + 5 * stepY, type: 1 }, { x: _x - stepX, y: _y + 5 * stepY, type: 1 },
    //             { x: _x, y: _y + 6 * stepY, type: 1 }
    //         ]]
    //     }
    // },
    positionCayThong() {
        var w = cc.view.getFrameSize().width;
        var h = cc.view.getFrameSize().height;
        var _x = cc.view.getFrameSize().width - 15;
        var _y = -130 + cc.view.getFrameSize().height * 2;
        var stepX = 90;
        var stepY = -90;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
            _x = cc.view.getFrameSize().width;
            _y = -50 + cc.view.getFrameSize().height * 2;
            stepX = 65;
            stepY = -55;
        }
        this.COMY = {
            position: [[
                { x: _x, y: _y, type: 1 },
                { x: _x - stepX, y: _y + stepY, type: 1 }, { x: _x, y: _y + stepY, type: 1 }, { x: _x + stepX, y: _y + stepY, type: 1 },
                { x: _x, y: _y + 2 * stepY, type: 1 }, { x: _x + stepX, y: _y + 2 * stepY, type: 2 }, { x: _x + 2 * stepX, y: _y + 2 * stepY, type: 2 }, { x: _x - stepX, y: _y + 2 * stepY, type: 2 }, { x: _x - 2 * stepX, y: _y + 2 * stepY, type: 2 },
                { x: _x, y: _y + 3 * stepY, type: 3 }, { x: _x + stepX, y: _y + 3 * stepY, type: 3 }, { x: _x + 2 * stepX, y: _y + 3 * stepY, type: 2 }, { x: _x + 3 * stepX, y: _y + 3 * stepY, type: 1 }, { x: _x - stepX, y: _y + 3 * stepY, type: 3 }, { x: _x - 2 * stepX, y: _y + 3 * stepY, type: 2 }, { x: _x - 3 * stepX, y: _y + 3 * stepY, type: 1 },
                { x: _x, y: _y + 4 * stepY, type: 3 }, { x: _x + stepX, y: _y + 4 * stepY, type: 2 }, { x: _x + 2 * stepX, y: _y + 4 * stepY, type: 2 }, { x: _x + 3 * stepX, y: _y + 4 * stepY, type: 1 }, { x: _x + 4 * stepX, y: _y + 4 * stepY, type: 1 }, { x: _x - stepX, y: _y + 4 * stepY, type: 2 }, { x: _x - 2 * stepX, y: _y + 4 * stepY, type: 2 }, { x: _x - 3 * stepX, y: _y + 4 * stepY, type: 1 }, { x: _x - 4 * stepX, y: _y + 4 * stepY, type: 1 },
                { x: _x, y: _y + 5 * stepY, type: 3 }, { x: _x + stepX, y: _y + 5 * stepY, type: 2 }, { x: _x + 2 * stepX, y: _y + 5 * stepY, type: 2 }, { x: _x + 3 * stepX, y: _y + 5 * stepY, type: 1 }, { x: _x + 4 * stepX, y: _y + 5 * stepY, type: 1 }, { x: _x - stepX, y: _y + 5 * stepY, type: 2 }, { x: _x - 2 * stepX, y: _y + 5 * stepY, type: 2 }, { x: _x - 3 * stepX, y: _y + 5 * stepY, type: 1 }, { x: _x - 4 * stepX, y: _y + 5 * stepY, type: 1 },
                { x: _x, y: _y + 6 * stepY, type: 2 }, { x: _x + stepX, y: _y + 6 * stepY, type: 1 }, { x: _x - stepX, y: _y + 6 * stepY, type: 1 },
                { x: _x, y: _y + 7 * stepY, type: 2 }, { x: _x + stepX, y: _y + 7 * stepY, type: 1 }, { x: _x - stepX, y: _y + 7 * stepY, type: 1 },
                // { x: _x, y: _y + 8 * stepY, type: 2 }, { x: _x + stepX, y: _y + 8 * stepY, type: 1 }, { x: _x - stepX, y: _y + 8 * stepY, type: 1 }
            ]]
        }
    },
    positionCoMy() {
        var w = cc.view.getFrameSize().width;
        var h = cc.view.getFrameSize().height;
        var stepX = 50;
        var stepY = -50;
        var _x = w;
        var _y = -130 + h * 2;

        // const penguinMap = [
        //     ".............444........",
        //     "............44444.......",
        //     "........444444444.......",
        //     ".......4444444444.......",
        //     "......444444444444......",
        //     "......444444444444......",
        //     ".....44444444444444.....",
        //     "....444433....334444....",
        //     "....4443333..3333444....",
        //     "....4433223..3223344....",
        //     "....4.32..3..3..23.4....",
        //     "....4.32..3..3..23.4....",
        //     ".....133333..333331.....",
        //     "....111333....333111....",
        //     "....1111133333311111....",
        //     "...55111111111111155....",
        //     "..5521111111111115255...",
        //     ".5521111111111113555255.",
        //     "555211111133333333552555",
        //     "552111111133333333355255",
        //     "552111333133333333355255",
        //     "55.533333333333333335.55",
        //     "...533333333333333335...",
        //     "...533333333333333335...",
        //     "....3333333333333333....",
        //     "....3333333333333333....",
        //     ".....33443333334433.....",
        //     "......444433334444......",
        //     ".......4443333444.......",
        // ];

        const penguinMap = [
            ".....1.....",
            ".....11.....",
            "....1111....",
            "..1111111..",
            "...11111...",
            "..1111111..",
            "1.1111111.1",
            "...11111...",
            "..1111111..",
            ".111111111.",
            "1..11111..1",
            "....111....",
            "...11111...",
        ];

        this.COMY = { position: [[]] };

        for (let row = 0; row < penguinMap.length; row++) {
            const line = penguinMap[row];
            for (let col = 0; col < line.length; col++) {
                const ch = line[col];
                if (ch !== ".") {
                    this.COMY.position[0].push({
                        x: _x + (col - line.length / 2) * stepX,
                        y: _y + row * stepY,
                        type: parseInt(ch)
                    });
                }
            }
        }
    },
    positionNoelFace() {
        const w = cc.view.getFrameSize().width;
        const h = cc.view.getFrameSize().height;
        const _x = w;
        const _y =  h ;
        const step = 25;

        const pos = [];

        // // 1️⃣ Mũ đỏ
        // for (let a = -Math.PI / 3; a < Math.PI / 3; a += 0.1) {
        //     const r = 220;
        //     pos.push({ x: _x + r * Math.cos(a), y: _y + 400 + r * Math.sin(a), type: 1 });
        // }

        // // 2️⃣ Viền trắng mũ
        // for (let a = -Math.PI / 3; a < Math.PI / 3; a += 0.15) {
        //     const r = 180;
        //     pos.push({ x: _x + r * Math.cos(a), y: _y + 350 + r * Math.sin(a), type: 2 });
        // }

        // // 3️⃣ Mặt (đường tròn xanh lá)
        // for (let a = 0; a < 2 * Math.PI; a += 0.2) {
        //     const rx = 160, ry = 130;
        //     pos.push({ x: _x + rx * Math.cos(a), y: _y + 100 + ry * Math.sin(a), type: 3 });
        // }

        // // 4️⃣ Miệng (cam)
        // for (let a = Math.PI / 6; a < (5 * Math.PI) / 6; a += 0.2) {
        //     const r = 90;
        //     pos.push({ x: _x + r * Math.cos(a), y: _y + 50 + r * Math.sin(a), type: 4 });
        // }

        // 5️⃣ Mắt (trắng + đen)
        pos.push({ x: _x - 250, y: _y + 350, type: 2 });
        pos.push({ x: _x - 280, y: _y + 380, type: 2 });
        pos.push({ x: _x - 270, y: _y + 410, type: 2 });

        pos.push({ x: _x - 50, y: _y + 150, type: 1 });
        pos.push({ x: _x + 50, y: _y + 150, type: 1 });

        // 6️⃣ Chóp mũ (trắng)
        // pos.push({ x: _x + 250, y: _y + 480, type: 2 });

        this.COMY = { position: [pos] };
    },
    coMy() {
        // this.positionCoMy();
        this.positionNoelFace();
        this.count = 0;
        var bl = 70;
        this.create_enemy_coMy(bl);
    },

    create_enemy_coMy(blood = 70) {
        this.dieEnemy = 0;
        this.countEnemy = 0;
        var self = this;
        // var j = 0;
        for (let i = 0; i < this.COMY.position.length; i++) {
            // this.schedule(() => {
            for (let j = 0; j < this.COMY.position[i].length; j++) {
                const element = this.COMY.position[i][j];
                if (element) {
                    var dstX = element.x - cc.view.getFrameSize().width;
                    var dstY = element.y - cc.view.getFrameSize().height * 2;
                    var x = element.x, y = element.y, points = [];
                    if (this.wave == 4 || this.wave == 3) {
                        x = element.x;
                        y = 2 * cc.view.getFrameSize().height + 100;
                        points = [cc.v2(x, y), cc.v2(element.x, element.y)];
                    } else {

                        if (element.x >= cc.view.getFrameSize().width) {
                            x = 2 * cc.view.getFrameSize().width + element.x;
                        } else {
                            x = - element.x;
                        }
                        points = [cc.v2(x, y), cc.v2(element.x, element.y)];
                    }
                    var bl = blood;
                    self.enemy2(element.type, element.x, element.y, 0, 0.5, 10, bl, true, dstX, dstY, points, i, j, 0.02 * j, 2);
                    self.time_create = 0;
                    self.countEnemy++;
                    // j++;
                }
            }
            // }, 0, this.COMY.position[i].length - 1);
        }
    },

    positionPenguin() {
        var w = cc.view.getFrameSize().width;
        var h = cc.view.getFrameSize().height;
        var stepX = 30;
        var stepY = -30;
        var _x = w;
        var _y = -130 + h * 2;

        const penguinMap = [
            ".............444........",
            "............44444.......",
            "........444444444.......",
            ".......4444444444.......",
            "......444444444444......",
            "......444444444444......",
            ".....44444444444444.....",
            "....444433....334444....",
            "....4443333..3333444....",
            "....4433223..3223344....",
            "....4.32..3..3..23.4....",
            "....4.32..3..3..23.4....",
            ".....133333..333331.....",
            "....111333....333111....",
            "....1111133333311111....",
            "...55111111111111155....",
            "..5521111111111115255...",
            ".5521111111111113555255.",
            "555211111133333333552555",
            "552111111133333333355255",
            "552111333133333333355255",
            "55.533333333333333335.55",
            "...533333333333333335...",
            "...533333333333333335...",
            "....3333333333333333....",
            "....3333333333333333....",
            ".....33443333334433.....",
            "......444433334444......",
            ".......4443333444.......",
        ];

        this.COMY = { position: [[]] };

        for (let row = 0; row < penguinMap.length; row++) {
            const line = penguinMap[row];
            for (let col = 0; col < line.length; col++) {
                const ch = line[col];
                if (ch !== ".") {
                    this.COMY.position[0].push({
                        x: _x + (col - line.length / 2) * stepX,
                        y: _y + row * stepY,
                        type: parseInt(ch)
                    });
                }
            }
        }
    },

    chim_canh_cut() {
        this.positionPenguin();
        this.count = 0;
        var bl = 70;
        this.create_enemy_penguin(bl);
    },

    create_enemy_penguin(blood = 70) {
        this.dieEnemy = 0;
        this.countEnemy = 0;
        var self = this;
        // var j = 0;
        for (let i = 0; i < this.COMY.position.length; i++) {
            // this.schedule(() => {
            for (let j = 0; j < this.COMY.position[i].length; j++) {
                const element = this.COMY.position[i][j];
                if (element) {
                    var dstX = element.x - cc.view.getFrameSize().width;
                    var dstY = element.y - cc.view.getFrameSize().height * 2;
                    var x = element.x, y = element.y, points = [];
                    if (this.wave == 4 || this.wave == 3) {
                        x = element.x;
                        y = 2 * cc.view.getFrameSize().height + 100;
                        points = [cc.v2(x, y), cc.v2(element.x, element.y)];
                    } else {

                        if (element.x >= cc.view.getFrameSize().width) {
                            x = 2 * cc.view.getFrameSize().width + element.x;
                        } else {
                            x = - element.x;
                        }
                        points = [cc.v2(x, y), cc.v2(element.x, element.y)];
                    }
                    var bl = blood;
                    self.enemy2(element.type, element.x, element.y, 0, 0.5, 10, bl, true, dstX, dstY, points, i, j, 0.005 * j, 4);
                    self.time_create = 0;
                    self.countEnemy++;
                    // j++;
                }
            }
            // }, 0, this.COMY.position[i].length - 1);
        }
    },


    posRotation() {
        var _x = cc.view.getFrameSize().width;
        var _y = -150 + cc.view.getFrameSize().height * 2;
        var stepX = 120;
        var stepY = -120;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
            _x = cc.view.getFrameSize().width;
            _y = -100 + cc.view.getFrameSize().height * 2;
            stepX = 90;
            stepY = -90;
        }
        this.COMY = {
            position: [[
                { x: _x - 0 * stepX, y: _y - 0 * stepY, type: 1 },
                { x: _x - 1 * stepX, y: _y - 0 * stepY, type: 1 },
                { x: _x - 2 * stepX, y: _y - 0 * stepY, type: 1 },
                { x: _x - 2 * stepX, y: _y + 1 * stepY, type: 1 },
                { x: _x - 2 * stepX, y: _y + 2 * stepY, type: 1 },
                { x: _x - 2 * stepX, y: _y + 3 * stepY, type: 1 },
                { x: _x - 1 * stepX, y: _y + 3 * stepY, type: 1 },
                { x: _x - 0 * stepX, y: _y + 3 * stepY, type: 1 },
                { x: _x + 1 * stepX, y: _y + 3 * stepY, type: 1 },
                { x: _x + 2 * stepX, y: _y + 3 * stepY, type: 1 },
                { x: _x + 2 * stepX, y: _y + 2 * stepY, type: 1 },
                { x: _x + 2 * stepX, y: _y + 1 * stepY, type: 1 },
                { x: _x + 2 * stepX, y: _y + 0 * stepY, type: 1 },
                { x: _x + 1 * stepX, y: _y + 0 * stepY, type: 12 },
            ], [
                { x: _x - 0 * stepX, y: _y + 1.5 * stepY, type: 7 },
            ]
            ]
        }
    },
    create_Rotation() {
        this.posRotation();
        this.count = 0;
        var bl = 30000;
        this.create_enemy_Rotation(bl);
    },

    create_enemy_Rotation(blood = 70) {
        this.dieEnemy = 0;
        this.countEnemy = 0;
        var self = this;
        for (let i = 0; i < this.COMY.position.length; i++) {
            for (let j = 0; j < this.COMY.position[i].length; j++) {
                const element = this.COMY.position[i][j];
                if (element) {
                    var dstX = element.x - cc.view.getFrameSize().width;
                    var dstY = element.y - cc.view.getFrameSize().height * 2;
                    var x = element.x, y = element.y, points = [];
                    if (this.wave == 4 || this.wave == 3) {
                        x = element.x;
                        y = 2 * cc.view.getFrameSize().height + 100;
                        points = [cc.v2(x, y), cc.v2(element.x, element.y)];
                    } else {

                        if (element.x >= cc.view.getFrameSize().width) {
                            x = 2 * cc.view.getFrameSize().width + element.x;
                        } else {
                            x = - element.x;
                        }
                        points = [cc.v2(x, y), cc.v2(element.x, element.y)];
                    }
                    var bl = blood;
                    if (element.type == 7) bl = 500;
                    self.enemy4(element.type, element.x, element.y, 0, 0.5, 10, bl, true, dstX, dstY, points, i, j, 0.02 * j);
                    self.time_create = 0;
                    self.countEnemy++;
                }
            }
        }
    },

    squad() {
        this.dieEnemy = 0;
        this.countEnemy = 0;
        var _x = cc.view.getFrameSize().width;
        var _y = cc.view.getFrameSize().height * 2;
        var stepX = 100;
        var stepY = 100;
        this.CAYTHONG = {
            position: [
                { x: _x + 0 * stepX, y: _y + 1 * stepY, type: 1 },
                { x: _x + 1 * stepX, y: _y + 1 * stepY, type: 2 },
                { x: _x - 1 * stepX, y: _y + 1 * stepY, type: 2 },
                { x: _x + 2 * stepX, y: _y + 1 * stepY, type: 1 },
                { x: _x - 2 * stepX, y: _y + 1 * stepY, type: 1 },
                { x: _x + 3 * stepX, y: _y + 1 * stepY, type: 2 },
                { x: _x - 3 * stepX, y: _y + 1 * stepY, type: 2 },
            ]
        }
        this.count = 0;
        var self = this;
        var num = 0;
        this.schedule(() => {
            self.countEnemy += this.CAYTHONG.position.length;
            var type = 5;
            if (num < 5) type = 5;
            else if (num < 10) type = 1;
            else if (num < 15) type = 2;
            else if (num < 20) type = 3;
            else if (num < 25) type = 4;
            else if (num < 30) type = 1;
            else if (num < 35) type = 2;
            else if (num < 40) type = 3;
            else if (num < 45) type = 4;
            else if (num < 50) type = 1;
            else if (num = 50) type = 2;
            self.create_enemy_squad(type);
            num++;
        }, 0.2, 50);
    },
    create_enemy_squad(type) {
        for (let i = 0; i < this.CAYTHONG.position.length; i++) {
            const element = this.CAYTHONG.position[i];
            var dstX = element.x - cc.view.getFrameSize().width;
            var dstY = element.y - cc.view.getFrameSize().height * 2;
            var blood = 31;
            // var type = cc.randomBetween(5, 12);
            var y = element.y;
            if (type == 7 && element.type == 1) {
                y += 150;
            }
            this.enemy5(type, element.x, y, 0, 8, 10, blood, true, dstX, dstY, null, true);
        }
    },


    positionClassic() {
        var _x = cc.view.getFrameSize().width;
        var _y = -180 + cc.view.getFrameSize().height * 2;
        var stepX = 100;
        var stepY = -100;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
            _x = cc.view.getFrameSize().width;
            _y = -80 + cc.view.getFrameSize().height * 2;
            stepX = 60;
            stepY = -60;
        }
        this.COMY = {
            position: [
                // { x: _x - 7, y: _y - 344, type: 4, _scale: 1.1 },
                { x: _x + 0 * stepX, y: _y, type: 3, _scale: 1.2 },
                { x: _x + 1.7 * stepX, y: _y + 0.1 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.7 * stepX, y: _y + 0.1 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 1.1 * stepX, y: _y + 0.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.35 * stepX, y: _y + 0.6 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.1 * stepX, y: _y + 0.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.35 * stepX, y: _y + 0.6 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 1.4 * stepX, y: _y + 1.25 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0 * stepX, y: _y + 1.1 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.4 * stepX, y: _y + 1.35 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 1.5 * stepX, y: _y + 1.8 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.95 * stepX, y: _y + 1.8 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.3 * stepX, y: _y + 1.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.3 * stepX, y: _y + 1.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.95 * stepX, y: _y + 1.7 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 2.5 * stepX, y: _y + 2.1 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 1.9 * stepX, y: _y + 2.3 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 1.3 * stepX, y: _y + 2.4 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.7 * stepX, y: _y + 2.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0 * stepX, y: _y + 2.75 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.7 * stepX, y: _y + 2.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.2 * stepX, y: _y + 2.3 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.7 * stepX, y: _y + 2 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 2.15 * stepX, y: _y + 1.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 2.7 * stepX, y: _y + 1.55 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 3 * stepX, y: _y + 2.4 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 2.3 * stepX, y: _y + 2.8 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 1.7 * stepX, y: _y + 3 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 1 * stepX, y: _y + 3.2 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.3 * stepX, y: _y + 3.3 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.4 * stepX, y: _y + 3.2 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.2 * stepX, y: _y + 2.9 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.7 * stepX, y: _y + 2.6 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 2.2 * stepX, y: _y + 2.4 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 2.7 * stepX, y: _y + 2.0 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 3.2 * stepX, y: _y + 1.7 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 1.35 * stepX, y: _y + 3.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.65 * stepX, y: _y + 3.8 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.1 * stepX, y: _y + 3.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.85 * stepX, y: _y + 3.55 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.5 * stepX, y: _y + 3.4 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 1.6 * stepX, y: _y + 4.6 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.95 * stepX, y: _y + 4.3 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.3 * stepX, y: _y + 4.3 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.55 * stepX, y: _y + 4.2 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1.3 * stepX, y: _y + 4.1 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 2 * stepX, y: _y + 5.2 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 1.15 * stepX, y: _y + 5.1 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.6 * stepX, y: _y + 4.9 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.1 * stepX, y: _y + 4.65 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 1 * stepX, y: _y + 4.55 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 1.6 * stepX, y: _y + 5.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.7 * stepX, y: _y + 5.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 0.1 * stepX, y: _y + 5.3 * stepY, type: 3, _scale: 1.2 },
                { x: _x - 0.5 * stepX, y: _y + 5 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 2 * stepX, y: _y + 6.2 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 1.2 * stepX, y: _y + 6.1 * stepY, type: 3, _scale: 1.2 },

                { x: _x + 1.6 * stepX, y: _y + 6.7 * stepY, type: 3, _scale: 1.2 },
                { x: _x + 1.1 * stepX, y: _y + 7.2 * stepY, type: 3, _scale: 1.2 },


                { x: _x + 0.65 * stepX, y: _y + 0.9 * stepY, type: 1, _scale: 1.5 },
                { x: _x - 0.65 * stepX, y: _y + 0.9 * stepY, type: 1, _scale: 1.5 },
                // { x: _x - 0 * stepX, y: _y + 2 * stepY, type: 2, _scale: 2 },
            ]
        }
    },
    classic() {
        this.positionClassic();
        this.count = 0;
        this.create_enemy_classic();
    },

    create_enemy_classic() {
        this.dieEnemy = 0;
        this.countEnemy = 0;
        var self = this;
        var end = this.COMY.position[this.COMY.position.length - 1];
        var j = 0;
        this.schedule(() => {
            const element = this.COMY.position[j];
            var dstX = element.x - cc.view.getFrameSize().width;
            var dstY = element.y - cc.view.getFrameSize().height * 2;
            var x = end.x;
            var y = 2 * cc.view.getFrameSize().height + 100;
            var points = [];
            // if (element.x > cc.view.getFrameSize().width) {
            //     points = [cc.v2(x, y), cc.v2(2 * cc.view.getFrameSize().width, 1 * cc.view.getFrameSize().height),
            //     cc.v2(2 * cc.view.getFrameSize().width, 0.5 * cc.view.getFrameSize().height),
            //     cc.v2(0, cc.view.getFrameSize().height),
            //     cc.v2(0, 2 * cc.view.getFrameSize().height), cc.v2(element.x, element.y)];
            // } else {
            //     points = [cc.v2(x, y), cc.v2(0, 1 * cc.view.getFrameSize().height),
            //     cc.v2(0, 0.5 * cc.view.getFrameSize().height),
            //     cc.v2(2 * cc.view.getFrameSize().width, cc.view.getFrameSize().height),
            //     cc.v2(2 * cc.view.getFrameSize().width, 2 * cc.view.getFrameSize().height),
            //     cc.v2(element.x, element.y)];
            // }
            points = [cc.v2(element.x, y), cc.v2(element.x, element.y)]
            var bl = 40;
            var time = 0.5;
            // var time = 0;

            // if (element.type == 4) {
            //     time = 3;
            //     bl = 500;
            // }
            self.enemy3(element.type, element.x, element.y, element._scale, time, element.angle, bl, true, dstX, dstY, points, 0, j, j * 0.02, 2);
            self.countEnemy++;
            j++;
        }, 0.01, this.COMY.position.length - 1);


    },

    enemy5(type, x, y, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, destroyComplete) {
        var enemy = PoolEnemy.instance.getObject(type);
        if (!enemy) return;
        enemy.getComponent('Enemy').setData5(this, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, destroyComplete);
    },
    enemy2(type, x, y, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, idArr, idInArr, delay, timeBattu) {
        var enemy = PoolEnemy.instance.getObject(type);
        if (!enemy) return;
        enemy.getComponent('Enemy').setData2(this, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, idArr, idInArr, delay, timeBattu);
    },
    enemy3(type, x, y, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, idArr, idInArr, delay, timeBattu) {
        var enemy = PoolEnemy.instance.getObject(type);
        if (!enemy) return;
        enemy.getComponent('Enemy').setData3(this, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, idArr, idInArr, delay, timeBattu);
    },
    enemy4(type, x, y, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, idArr, idInArr, delay, timeBattu) {
        var enemy = PoolEnemy.instance.getObject(type);
        if (!enemy) return;
        enemy.getComponent('Enemy').setData4(this, x, y, type, isBullet, duration, damage, blood, isAttack, dstX, dstY, id, idArr, idInArr, delay, timeBattu);
    },

    create_random_enemy() {
        var self = this;
        this.countEnemy = 60;
        var blood = 70;
        this.schedule(() => {
            var type = cc.randomBetween(1, 4);
            var enemy = PoolEnemy.instance.getObject(type);
            if (!enemy) return;
            var x = cc.randomBetween(0.3 * cc.view.getFrameSize().width, 1.7 * cc.view.getFrameSize().width);
            var y = 2 * cc.view.getFrameSize().height + 100;
            enemy.getComponent('Enemy').setData5(self, x, y, type, 1, 1, 1, blood, 1, 1, 1, 1, false);
            blood += 4;
        }, 0.2, this.countEnemy - 1);

    },

    create_coin(x, y) {
        var coin = PoolCoin.instance.getObject();
        coin.getComponent('Coin').setData(x, y);
        Game.instance.score += cc.randomBetween(50, 100);
        Game.instance.lblCoin.string = "" + cc.moneyFomat(Game.instance.score);
    },
    create_coin2(type, x, y) {
        var coin = PoolCoin.instance.getObject();
        coin.getComponent('Coin').setData2(type, x, y);
        if (type == 4) {
            Game.instance.score += 1;
            Game.instance.lblCoin.string = "" + cc.moneyFomat(Game.instance.score);
        }
    },
    loadingWave() {
        this.countEnemy = 0;
        this.dieEnemy = 0;
        if (this.wave == 3) {
            // this.classic();
            // this.scheduleOnce(() => {
            // Game.instance.showEndGame2();
            // }, 2);
            // this.squad();
            this.chim_canh_cut();
        } else if (this.wave == 2) {
            // this.create_random_enemy();
            // Game.instance.showEndGame2();
            // this.classic();
            this.create_random_enemy();
            // this.squad();
            // this.create_Rotation();
        } else {
            Game.instance.showEndGame();
        }
        this.wave++;
    },
    onResize() {
        for (var i = 0; i < PoolEnemy.instance.allObjects.length; i++) {
            if (!PoolEnemy.instance.allObjects[i]) break;
            if (PoolEnemy.instance.allObjects[i].active) {
                PoolEnemy.instance.allObjects[i].getComponent('Enemy').onResize();
            }
        }
        // this.boss.getComponent('Boss').onResize();
    },

    getEnemyByType(type) {
        for (var i = 0; i < PoolEnemy.instance.allObjects.length; i++) {
            var enemy = PoolEnemy.instance.allObjects[i];
            if (enemy.active && enemy.type == type) {
                return enemy;
            }
        }
        return null;
    },

    onChangeTimeScale() {
        for (var i = 0; i < PoolEnemy.instance.allObjects.length; i++) {
            if (PoolEnemy.instance.allObjects[i].active) {
                PoolEnemy.instance.allObjects[i].getComponent('Enemy').onChangeTimeScale();
            }
        }
    }
});
