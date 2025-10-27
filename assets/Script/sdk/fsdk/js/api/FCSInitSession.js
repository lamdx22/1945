import FMessage from "./FMessage";

export default class FCSInitSession extends FMessage {
    // sessionId = "";
    constructor(sessionId) {
        super();
        this.sessionId = sessionId;
        this.event = "f_cs_init_session";
    }

}