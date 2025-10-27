import FPlaySDK from "./sdk/playable_sdk/js/FPlaySDK";
import language from "./Language";
import FConstant from "./sdk/playable_sdk/js/FConstant";

class Config {
    constructor() {
        this.isSendInfo = 0;
        this.isPlaySound = true;

        this.defaultAds = 0;
        this.IronSource = 1;
        this.Unity = 2;
        this.Adwords = 3;
        this.Applovin = 4;
        this.Facebook = 5;
        this.Adcolony = 6;
        this.Mintegral = 7;
        this.Vungle = 8;
        this.Maio = 9;
        this.Pangle = 10;
        this.Moloco = 11;

        this.defaultGame = 3;
        this.G_1942 = 1;
        this.G_1945 = 2;
        this.Falcon = 3;
        this.Galaxiga = 4;
        this.FalconVip = 5;
        this.StickBattle = 6;

        this.linkAndroid = '';
        this.linkiOS = '';

        this.version = "version";
        this.PlayableAdsGame = this.defaultGame;
        this.PlayableAdsType = this.defaultAds;

        if (this.PlayableAdsGame === this.Falcon) {
            this.linkAndroid = 'https://play.google.com/store/apps/details?id=invaders.os.galaxy.space.shooter.attack.classic';
            this.linkiOS = 'https://apps.apple.com/us/app/id1337514468';
        } else if (this.PlayableAdsGame === this.Galaxiga) {
            this.linkAndroid = 'https://play.google.com/store/apps/details?id=com.os.space.force.galaxy.alien';
            this.linkiOS = 'https://apps.apple.com/us/app/id1519367184';
        } else if (this.PlayableAdsGame === this.FalconVip) {
            this.linkAndroid = 'https://play.google.com/store/apps/details?id=com.os.falcon.galaxy.space.shooter.attack.vip';
            this.linkiOS = '';
        } else if (this.PlayableAdsGame == this.G_1945) {
            this.linkAndroid = 'https://play.google.com/store/apps/details?id=com.os.airforce';
            this.linkiOS = 'https://itunes.apple.com/us/app/id1460632826';
        } else if (this.PlayableAdsGame == this.G_1942) {
            this.linkAndroid = 'https://play.google.com/store/apps/details?id=com.os.wars.squadron';
            this.linkiOS = 'https://itunes.apple.com/us/app/id1422972690';
        } else if (this.PlayableAdsGame == this.StickBattle) {
            this.linkAndroid = 'https://play.google.com/store/apps/details?id=com.stickman.shadow.battle';
            this.linkiOS = 'https://apps.apple.com/us/app/id1500353137';
        }
        if (this.PlayableAdsType === this.Adwords || this.PlayableAdsType === this.Facebook) {
            this.isPlaySound = false;
        }
        // this.sendInfo();
    }

    onGameReady() {
        if (this.PlayableAdsType === this.Mintegral) window.gameReady && window.gameReady();
    }

    openLinkApp() {
        if (this.PlayableAdsType === this.Unity || this.PlayableAdsType === this.Applovin) {
            if (cc.sys.os == cc.sys.OS_IOS) mraid.open(this.linkiOS);
            else mraid.open(this.linkAndroid);
        } else if (this.PlayableAdsType === this.IronSource) {
            dapi.openStoreUrl();
        } else if (this.PlayableAdsType === this.Adwords) {
            if (cc.sys.os == cc.sys.OS_IOS) window.open(this.linkiOS);
            else window.open(this.linkAndroid);
        } else if (this.PlayableAdsType === this.Facebook) {
            FbPlayableAd.onCTAClick();
        } else if (this.PlayableAdsType === this.Adcolony) {
            if (cc.sys.os == cc.sys.OS_IOS) mraid.openStore(this.linkiOS);
            else mraid.openStore(this.linkAndroid);
        } else if (this.PlayableAdsType === this.Mintegral) {
            window.install && window.install();
        } else if (this.PlayableAdsType === this.Vungle) {
            parent.postMessage('download', '*');
        } else if (this.PlayableAdsType === this.Maio) {
            Maio.openClickUrl('https://maio.jp');
        } else if (this.PlayableAdsType === this.Pangle) {
            window.openAppStore();
        } else if (this.PlayableAdsType === this.Moloco) {
            FbPlayableAd.onCTAClick();
        }
    }

    getGame() {
        var name = '';
        var pack = "";
        switch (this.PlayableAdsGame) {
            case this.Falcon:
                name = FConstant.games.FALCON_SQUAD;
                pack = "invaders.os.galaxy.space.shooter.attack.classic";
                break;
            case this.Galaxiga:
                name = FConstant.games.GALAXIGA;
                pack = "com.os.space.force.galaxy.alien";
                break;
            case this.FalconVip:
                name = FConstant.games.FALCON_SQUAD;
                pack = "com.os.falcon.galaxy.space.shooter.attack.vip";
                break;
            case this.G_1945:
                name = FConstant.games._1945;
                pack = "com.os.airforce";
                break;
            case this.G_1942:
                name = FConstant.games._1942;
                pack = "com.os.wars.squadron";
                break;
        }
        return { name: name, package: pack };
    }

    getNetwork() {
        var network = '';
        switch (this.PlayableAdsType) {
            case this.IronSource:
                network = FConstant.sources.IRONSRC;
                break;
            case this.Unity:
                network = FConstant.sources.UNITY;
                break;
            case this.Adwords:
                network = FConstant.sources.ADWORDS;
                break;
            case this.Applovin:
                network = FConstant.sources.APPLOVIN;
                break;
            case this.Adcolony:
                network = FConstant.sources.ADCOLONY;
                break;
            case this.Facebook:
                network = FConstant.sources.FACEBOOK;
                break;
            case this.Vungle:
                network = FConstant.sources.VUNGLE;
                break;
            case this.Mintegral:
                network = FConstant.sources.MINTEGRAL;
                break;
            case this.Maio:
                network = FConstant.sources.MAIO;
                break;
            case this.Pangle:
                network = FConstant.sources.PANGLE;
                break;
            case this.Moloco:
                network = FConstant.sources.MOLOCO;
                break;
        }
        return network;
    }

    onEndGame() {
        if (this.PlayableAdsType === this.Mintegral)
            window.gameEnd && window.gameEnd();
        if (this.PlayableAdsType === this.Vungle)
            parent.postMessage('complete', '*');
    }

    sendInfo() {
        if (this.isSendInfo == 1) {
            var os = '';
            if (cc.sys.os == cc.sys.OS_IOS) os = FConstant.platforms.IOS;
            if (cc.sys.os == cc.sys.OS_ANDROID) os = FConstant.platforms.ANDROID;

            FPlaySDK.getInstance().sendInfo({
                dev: FConstant.devs.defaultDev,
                name: '' + this.getGame().name + '_v' + this.version,
                version: this.version,
                game: this.getGame().name,
                gameId: this.getGame().package,
                adSource: this.getNetwork(),
                localize: language.getLanguage(),
                os: os,
                screenWidth: cc.view.getFrameSize().width * devicePixelRatio,
                screenHeight: cc.view.getFrameSize().height * devicePixelRatio
            });
            // FPlaySDK.getInstance().onRemoteConfig = function () {
            // alert((FPlaySDK.getInstance().remoteConfig.test == 4));
            // console.log('vao day');
            // }
        }
    }
}
var CONFIG = new Config();
export default CONFIG;