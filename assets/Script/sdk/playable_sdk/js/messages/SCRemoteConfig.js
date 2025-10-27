import FMessage from "../../../fsdk/js/api/FMessage";
import FPlaySDK from "../FPlaySDK"
export default class SCRemoteConfig extends FMessage {
    // state = 0;

    constructor() {
        super();
        this.event = "sc_remote_config";
    }

    onData(fClient, scRemoteConfig){
        FPlaySDK.getInstance().remoteConfig = scRemoteConfig.mapKeyValue;
        if (FPlaySDK.getInstance().onRemoteConfig)
            FPlaySDK.getInstance().onRemoteConfig();
    }

}