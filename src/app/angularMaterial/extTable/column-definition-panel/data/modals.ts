import { UntypedFormGroup } from "@angular/forms";
import { FieldConfig } from "../../../field.interface";

export interface DataInput {
    name: string;
    propsToAdd: FieldConfig[];
    panels: any[];
    index: number;
}
