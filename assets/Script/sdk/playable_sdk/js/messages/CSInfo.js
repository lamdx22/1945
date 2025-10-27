import FMessage from "../../../fsdk/js/api/FMessage";
export default class CSInfo extends FMessage{
    constructor(jsonText){
        super();
        this.jsonText = jsonText;
        this.event = "cs_info";
    }
}