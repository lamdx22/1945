import FMessage from "../../../fsdk/js/api/FMessage";
import FSDK from "../../../fsdk/js/FSDK";

export default class SCInfo extends FMessage {
    // state = 0;

    constructor() {
        super();
        this.event = "sc_info";
    }

    onData(fClient, scInfo){
        console.log("server received log");
    }

}




