import { Component, Input, OnInit, ViewChild } from "@angular/core";
import { FieldConfig } from "../../field.interface";
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from "@angular/forms";
import { ServiceService } from "../../../provider/service.service";
import { debounceTime, distinctUntilChanged } from "rxjs/operators";
import { Subject } from "rxjs";
import { MatSelect } from "@angular/material/select";
import { MatDialog } from "@angular/material/dialog";
import { debug } from "console";
import { MethodModel } from "../../../model/ts-structure";
@Component({
  selector: "app-events",
  templateUrl: "./events.component.html",
  styleUrls: ["./events.component.scss"],
})
export class EventsComponent implements OnInit {
  @ViewChild("select1", { static: true }) select: MatSelect;
  field: FieldConfig;
  group: UntypedFormGroup;
  functions: MethodModel[];
  
  functionInfoForm: UntypedFormGroup = new UntypedFormGroup({})
  formevent: any;
  selectedEvent: any;
  selectedFunction: MethodModel;
  formfield: any;
  txtQueryChanged: Subject<string> = new Subject<string>();
  mainDraggedArray: any;
  selectedField;
  selectedValue: {name: string, arguments: any[], parameters: any[]} = {
    name: undefined,
    arguments: [],
    parameters: []
  };
  widget;

  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder
  ) {
    this.txtQueryChanged
      .pipe(
        debounceTime(1000), // wait 1 sec after the last event before emitting last event
        distinctUntilChanged()
      ) // only emit if value is different from previous value
      .subscribe((model) => {
        this.changeVal(this.formevent, this.formfield);
        // Call your function which calls API or do anything you would like do after a lag of 1 sec
      });
  }

  ngOnInit(): void {
    this.service.currentDraggedArray.subscribe((success) => {
      this.mainDraggedArray = success;
    });
    this.selectedValue = this.field.value;
    if(this.selectedValue?.name) {
      this.selectedFunction = this.functions.find(fun => fun.name === this.selectedValue.name);
      this.selectedValue.arguments = this.selectedFunction.arguments;
      this.selectedValue.parameters = this.selectedValue.parameters;
      this.getParams();
    }
    this.service.currentSelectedField.subscribe((field: any) => {
      if(field){
        this.selectedField = field.field;
      }
    })

  }

  isOptional(text: string): boolean {
    return text.includes("?");
  }

  returnType(basicName: string): string {
    return basicName || "any";
  }

  selectFunction() {
    this.selectedValue.name = this.selectedFunction.name;
    this.selectedValue.arguments = this.selectedFunction.arguments;
    this.selectedValue.parameters = [];
    this.setValue();
    this.getParams();
  }

  getParams() {
    this.functionInfoForm = new UntypedFormGroup({});
    this.selectedFunction.arguments.forEach((argument, index) => {
      this.functionInfoForm.addControl(argument.name, new UntypedFormControl(this.selectedValue.parameters[index], !this.isOptional(argument.name)? [Validators.required]: []))
    });
  }

  argumentValueChange(argument: string, index: number) {
    this.selectedValue.parameters[index] = this.functionInfoForm.get(argument).value;
    this.setValue();
  }

  onFieldChange(event, field) {
    this.formevent = event;
    this.formfield = field;
    this.txtQueryChanged.next(event);
  }

  setValue() {
    this.group.get(this.field.name).setValue(this.selectedValue);
    this.changeVal(this.selectedValue, this.field);
  }

  async changeVal(event, field) {
    if (field.from !== "rightSideBar") {
      return;
    } else {
      if(field.parentId>=0 && field.columnIndex>=0){
        //agGrid=>columnfield
        this.service.updateColdefControlsValue(this.mainDraggedArray,event,field,this.selectedField);
        this.service.draggedArray.next(this.mainDraggedArray);
      }
      else{
        await this.service.changeValFromPropertyTab(
          this.mainDraggedArray,
          event,
          field
        );
        this.service.draggedArray.next(this.mainDraggedArray);
      }
    }
  }

  setField(field) {
    this.field = field;
    if (this.field.disabled === true) {
      this.group.controls[this.field.formControl].disable();
    }
  }

  setGroup(group) {
    this.group = group;
    if (this.field.disabled === true) {
      this.group.controls[this.field.formControl].disable();
    }
  }

  setFunctions(functions) {
    this.functions = functions;
  }
}
