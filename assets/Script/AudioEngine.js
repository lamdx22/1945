import CONFIG from "Config";
var AudioEngine = cc.Class({
    extends: cc.Component,

    properties: {
        audio: {
            default: [],
            type: [cc.AudioClip]
        }
    },

    statics: {
        instance: null,
    },

    onLoad: function () {
        AudioEngine.instance = this;
        cc.audioNamnx = this;
        if (this.currentAudio == null) {
            this.currentAudio = new Array(this.audio.length);
        }
    },

    playBackground() {
        if (this.currentAudio == null) {
            this.currentAudio = new Array(this.audio.length);
        }
        if (CONFIG.isPlaySound) {
            this.currentAudio[1] = cc.audioEngine.play(this.audio[1], true, 0.3);
        }
    },

    playEnemyDie() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[3] = cc.audioEngine.play(this.audio[3], false, 0.3);
        }
    },

    playBossDie() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[2] = cc.audioEngine.play(this.audio[2], false, 0.3);
        }
    },

    playHitBoss() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[4] = cc.audioEngine.play(this.audio[4], false, 0.3);
        }
    },

    playContinue() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[0] = cc.audioEngine.play(this.audio[0], false, 0.5);
        }
    },

    playphaocaoxa() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[5] = cc.audioEngine.play(this.audio[5], false, 1);
        }
    },

    playPlayerDie() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[6] = cc.audioEngine.play(this.audio[6], false, 0.6);
        }
    },

    playStart() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[7] = cc.audioEngine.play(this.audio[7], false, 1);
        }
    },

    playWin() {
        if (CONFIG.isPlaySound) {
            this.currentAudio[8] = cc.audioEngine.play(this.audio[8], false, 1);
        }
    },

    muteAudio() {
        if (CONFIG.PlayableAdsType === CONFIG.Adcolony) {
            cc.audioEngine.stop(this.currentAudio[1]);
        } else {
            cc.audioEngine.setVolume(this.currentAudio[1], 0);
        }
    },

    muteIS() {
        CONFIG.isPlaySound = false;
        cc.audioEngine.setVolume(this.currentAudio[1], 0);
    },
    unMuteIS() {
        CONFIG.isPlaySound = true;
        cc.audioEngine.setVolume(this.currentAudio[1], 0.3);
    },

    unmuteAudio() {
        if (CONFIG.isPlaySound)
            if (CONFIG.PlayableAdsType === CONFIG.Adcolony) {
                cc.audioEngine.stop(this.currentAudio[1]);
                this.currentAudio[1] = cc.audioEngine.play(this.audio[1], true, 0.3);
            } else {
                cc.audioEngine.setVolume(this.currentAudio[1], 0.3);
            }
    },

    onDestroy: function () {
        for (var i = 0; i < this.currentAudio.lengh; i++) {
            cc.audioEngine.stop(this.currentAudio[i]);
        }
    }
});