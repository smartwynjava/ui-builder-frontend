import { environment } from "../../environments/environment";
import { ServiceService } from "../service.service";

export class GeneralEvents {
    constructor(public service : ServiceService){

    }
    getEventCB(field,eventKey,event) {
        if (field[eventKey] && environment.library) {
            field[eventKey].functionCB(...field[eventKey].parameters,event);
        }
    }
}