import FMessage from "./FMessage";

export default class FSCInitSession extends FMessage {
    // state = 0;

    constructor() {
        super();
        this.event = "f_sc_init_session";
    }

    onData(fClient, fSCInitSession){
        console.log("sc_init_session");
    }

}

