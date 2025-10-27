import FSDK from "../../fsdk/js/FSDK";
import FClient from "../../fsdk/js/api/FClient";
import CSLog from "./messages/CSLog";
import CSInfo from "./messages/CSInfo";
import SCInfo from "./messages/SCInfo"
import SCRemoteConfig from "./messages/SCRemoteConfig";

export default class FPlaySDK{
    constructor() {
        if (!FPlaySDK.instance) {
            FPlaySDK.instance = this;
        }

        return FPlaySDK.instance;
    }

    static getInstance() {
        if (!FPlaySDK.instance) {
            FPlaySDK.instance = new FPlaySDK();
            FSDK.getInstance().addClient(new FClient("onesoft.com.vn", 11112, "playableads", true));
            FSDK.getInstance().start();
            FSDK.getInstance().register(new SCInfo());
            FSDK.getInstance().register(new SCRemoteConfig());
        }
        return FPlaySDK.instance;
    }

    log(event){
        FSDK.getInstance().send(new CSLog(event));
    }

    logGameResult(value){
        FSDK.getInstance().send(new CSLog("game_result:" + value));
    }

    logEndCard(value){
        FSDK.getInstance().send(new CSLog("end_card:" + value));
    }

    logClick(value){
        FSDK.getInstance().send(new CSLog("click:" + value));
    }

    sendInfo(config){
        FSDK.getInstance().send(new CSInfo(JSON.stringify(config)));
    }


}