import CONFIG from "Config";
import language from "./Language";
var Game = cc.Class({
    extends: cc.Component,

    properties: {
        background: cc.Node,
        backgroundL: cc.Node,
        backgroundR: cc.Node,
        taptap: cc.Node,
        enemyManager: cc.Node,
        fade: cc.Node,
        player: cc.Node,
        audioManager: cc.Node,
        soundOn: cc.Node,
        soundOff: cc.Node,
        speedBG: 2,
        defaultSpeedBG: 2,
        changeSpeedBGtype: 0,
        stepChangeBG: 0.02,
        numberPlayer: 0,
        coinIcon: cc.Node,
        lblCoin: cc.Label,
        skillButton: cc.Node,
        spriteBullet: [cc.SpriteFrame],
        girl: cc.Node,
        text: cc.Node
    },

    statics: {
        instance: null,
    },

    init() {
        if (this.backgroundSprite == null) {
            this.backgroundSprite = this.background.getComponent(cc.Sprite);
        }

        if (this.backgroundLSprite == null) {
            this.backgroundLSprite = this.backgroundL.getComponent(cc.Sprite);
        }

        if (this.backgroundRSprite == null) {
            this.backgroundRSprite = this.backgroundR.getComponent(cc.Sprite);
        }
        if (this.playerMoveScript == null) {
            this.playerMoveScript = this.background.getComponent('PlayerMove');
        }
        if (this.enemyManagerScript == null) {
            this.enemyManagerScript = this.enemyManager.getComponent('EnemyManager');
        }
        if (this.audioEngineScript == null) {
            this.audioEngineScript = this.audioManager.getComponent('AudioEngine');
        }
        this.audioEngineScript.playBackground();
        var self = this;
        cc.game.on(cc.game.EVENT_HIDE, function () {
            self.audioEngineScript.muteAudio();
        });

        cc.game.on(cc.game.EVENT_SHOW, function () {
            if (CONFIG.isPlaySound)
                self.audioEngineScript.unmuteAudio();
        });
        if (CONFIG.PlayableAdsType == CONFIG.Adcolony) {
            this.soundOn.active = true;
            this.soundOff.active = false;
        } else if (CONFIG.PlayableAdsType == CONFIG.Maio) {
            this.soundOn.active = false;
            this.soundOff.active = true;
            CONFIG.isPlaySound = false;
            this.audioEngineScript.muteAudio();
        } else {
            this.soundOn.active = false;
            this.soundOff.active = false;
        }
    },


    start() {
        this.isDown = false;
        this.constTimeScale = 1;
        this.canMovePlayer = false;
        Game.instance = this;
        this.paddingTop = -50;
        this.showStore = false;
        this.haveToDie = false;
        this.typeVersion = 1;
        this.isReady = false;
        // this.hideTapTap();
        // this.taptap.active = false;
        this.score = 0;
        this.curScore = 0;
        this.canFire = true;
        this.typeBullet = 2;
        this.typeBulletImg = 4;
        this.isClassic = false;
        this.countEnemyKilled = 0;
        this.oneTouchMove = false;
        window.addEventListener("falcon:mute", onMuteCallBack);
        window.addEventListener("falcon:unmute", onUnmuteCallBack);

        function onMuteCallBack() {
            self.audioEngineScript.muteIS();
        }
        function onUnmuteCallBack() {
            self.audioEngineScript.unMuteIS();
        }
        this.init();
        var self = this;
        cc.view.on('canvas-resize', () => {
            cc.view.setDesignResolutionSize(cc.view.getFrameSize().width * 2, cc.view.getFrameSize().height * 2, cc.ResolutionPolicy.SHOW_ALL);
            self.setParallelBackground();
            if (self.canMovePlayer) {
                self.playerMoveScript.onResize();
            }
            self.enemyManagerScript.onResize();
            self.onResize();
        });
        cc.view.setDesignResolutionSize(cc.view.getFrameSize().width * 2, cc.view.getFrameSize().height * 2, cc.ResolutionPolicy.SHOW_ALL);
        this._w = 0;
        this._h = 0;
        this.onResize();
        this.setParallelBackground();
        // this.enemyManagerScript.create_Rotation();
        // this.enemyManagerScript.classic();
        // this.startPlayer();
        // this.scheduleOnce(() => {
        //     self.audioEngineScript.unmuteAudio();
        // }, 2);
        var manager = cc.director.getCollisionManager();
        manager.enabled = true;
        // manager.enabledDebugDraw = true;
        // manager.enabledDrawBoundingBox = true;
        CONFIG.onGameReady();
        this.startPlayer();
    },

    onResize() {
        this._w = cc.view.getFrameSize().width;
        this._h = cc.view.getFrameSize().height;
        if (cc.view.getFrameSize().width > cc.view.getFrameSize().height) {
            this.taptap.scale = 1.5;
            this.taptap.y = -this._h + 40;
            this.girl.scale = 1;
            this.text.x = this.girl.x + 500;
            this.text.y = cc.view.getFrameSize().height;

        } else {
            this.taptap.scale = 2;
            this.taptap.y = -this._h + 80;
            this.girl.scale = 1.5;
            this.text.x = cc.view.getFrameSize().width;
            this.text.y = 1.5 *cc.view.getFrameSize().height;
        }
    },
    setSpeedBG(speed, step = 0.02) {
    },

    setParallelBackground() {
        var ori = this.backgroundSprite.spriteFrame.getOriginalSize().height;
        var h = cc.view.getFrameSize().height * 2;
        var rs = 0;
        var cnt = 0;
        while (rs < h * 2) {
            rs += ori;
            cnt++;
        }
        if (cnt <= 2) {
            this.background.setContentSize(Math.max(cc.view.getFrameSize().width, cc.view.getFrameSize().height) * 2, ori * 2);
        } else {
            this.background.setContentSize(Math.max(cc.view.getFrameSize().width, cc.view.getFrameSize().height) * 2, rs);
        }


        ori = this.backgroundLSprite.spriteFrame.getOriginalSize().height * 2;
        h = cc.view.getFrameSize().height * 2;
        rs = 0;
        cnt = 0;
        while (rs < h * 2) {
            rs += ori;
            cnt++;
        }
        if (cnt <= 2) {
            this.backgroundL.setContentSize(this.backgroundLSprite.spriteFrame.getOriginalSize().width, ori * 2);
        } else {
            this.backgroundL.setContentSize(this.backgroundLSprite.spriteFrame.getOriginalSize().width, rs);
        }

        ori = this.backgroundRSprite.spriteFrame.getOriginalSize().height * 2;
        h = cc.view.getFrameSize().height * 2;
        rs = 0;
        cnt = 0;
        while (rs < h * 2) {
            rs += ori;
            cnt++;
        }
        if (cnt <= 2) {
            this.backgroundR.setContentSize(this.backgroundRSprite.spriteFrame.getOriginalSize().width, ori * 2);
        } else {
            this.backgroundR.setContentSize(this.backgroundRSprite.spriteFrame.getOriginalSize().width, rs);
        }

        this.background.x = 0;
        this.background.y = 0;
    },

    hideTapTap() {
        this.taptap.active = false;
    },

    showbtStart() {
        this.taptap.active = true;
        this.playerMoveScript.player.active = false;
        this.onResize();
        this.playerMoveScript.onResize();
    },

    changeTimeScale(a) {
        this.constTimeScale = a;
        this.enemyManagerScript.onChangeTimeScale();
    },

    clickButtonTutorial() {

    },
    skillBullet() {
        var self = this;
        this.isSkillActive = true;
        this.scheduleOnce(() => {
            self.isSkillActive = false;
        }, 1);
    },

    clickButtonRocket() {

    },


    startPlayer() {
        if (this.showStore) {
            this.openLinkApp();
            return;
        }
        this.canMovePlayer = true;
        this.girl.active = false;
        this.text.active = false;
        this.playerMoveScript.setPosition(0, 0);
        // this.enemyManagerScript.create_random_enemy();
        this.enemyManagerScript.cayThong();
        // this.enemyManagerScript.squad();
        // Game.instance.setSpeedBG(1, 0.1);
    },

    showEndGame() {
        this.showStore = true;
        var self = this;
        var dy = 0.6;
        if (this._w > this._h) dy = 0.4;
        this.scheduleOnce(() => {
            self.audioEngineScript.playStart();
        }, 0.5);
        cc.tween(this.player)
            .to(0.5, { position: cc.v2(cc.view.getFrameSize().width, cc.view.getFrameSize().height * 0.4) }, { easing: 'fade' })
            .to(1, { position: cc.v2(cc.view.getFrameSize().width, cc.view.getFrameSize().height * 2 + 200) }, { easing: 'fade' })
            .call(() => {
                self.player.active = false;
                self.fade.active = true;
            }).start();
        CONFIG.onEndGame();
        // this.playerMoveScript.onResize();
    },

    showEndGame2() {
        this.showStore = true;
        var self = this;
        var dy = 0.4;
        this.playerMoveScript.playerScript.effectFire.active = false;
        this.playerMoveScript.playerScript.haoquang.active = true;

        if (this._w > this._h) dy = 0.4;
        cc.tween(this.player)
            .to(1, { position: cc.v2(cc.view.getFrameSize().width, cc.view.getFrameSize().height * dy - 200) }, { easing: 'fade' })
            .to(0.5, { position: cc.v2(cc.view.getFrameSize().width, cc.view.getFrameSize().height * dy) }, { easing: 'fade' })
            .start();
        // if (CONFIG.PlayableAdsType != CONFIG.Adwords)
            this.taptap.active = true;
        CONFIG.onEndGame();
    },


    showTutorial() {
        this.showStore = true;
        this.fade.active = true;
        this.skillButton.active = true;
        CONFIG.onEndGame();
    },

    openLinkApp() {
        console.log('vao store');
        CONFIG.openLinkApp();
    },

    openLinkApp2() {
        if (this.enemyManagerScript.dieEnemy > 0) {
            console.log('vao store');
            CONFIG.openLinkApp();
        }
    },

    clickButtonSound() {
        this.soundOn.active = false;
        this.soundOff.active = true;
        CONFIG.isPlaySound = !CONFIG.isPlaySound;
        this.audioEngineScript.muteAudio();
    },

    clickButtonSoundOff() {
        this.soundOn.active = true;
        this.soundOff.active = false;
        CONFIG.isPlaySound = !CONFIG.isPlaySound;
        this.audioEngineScript.unmuteAudio();
    },

    // update (dt) {},
});