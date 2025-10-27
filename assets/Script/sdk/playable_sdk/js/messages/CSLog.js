import FMessage from "../../../fsdk/js/api/FMessage";
export default class CSLog extends FMessage{
    constructor(text){
        super();
        this.text = text;
        this.event = "cs_log";
    }
}