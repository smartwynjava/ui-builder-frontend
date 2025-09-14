import { AfterContentInit, AfterViewInit, Component, ElementRef, Input, OnChanges, OnInit, Optional, Self, SimpleChanges, ViewChild } from "@angular/core";
import { ControlValueAccessor, NgControl } from "@angular/forms";

import { MentionConfig } from 'angular-cascadable-mentions';

interface VarInfo {
  name: string;
  isList?: boolean;
  children?: VarInfo[];
}

const variableNameRegex = '[a-zA-Z_$][0-9a-zA-Z_$]*';
const indexAccessRegex = '\\[[0-9]+\\]';
const arrayAccessRegex = `${variableNameRegex}(${indexAccessRegex})?`;

@Component({
  selector: "app-expression-input",
  templateUrl: "./expression-input.component.html",
})
export class ExpressionInputComponent implements OnInit, OnChanges, ControlValueAccessor {
  @Input() type: "input" | "textarea" = 'input';
  @Input() placeholder = `'Mr.' + {{person.firstName}} + {{person.lastName}} | capitalize`;
  @Input() variables: any[];
  @Input() label = "Expression";

  @ViewChild('expInput') input: ElementRef;
  @ViewChild('expTextArea') textarea: ElementRef;

  private mappedVariables: VarInfo[];

  isDisabled: boolean;
  value: number;

  mentionConfig: MentionConfig = {
    triggerChar: "{{",
    items: [],
    mentionSelect: (item) => `{${item.variableName}}}`,
    labelKey: 'variableName',
    hasChildren: true,
    getChildren: (item: string) => {
      return this.parseInput(item);
    },
    childTriggerRegex: new RegExp(`^${arrayAccessRegex}(\.?${arrayAccessRegex})*$`)
  };

  // Control value accessors
  private onTouchedCallback: () => any;
  private onChangeCallback: (_: any) => any;

  constructor(@Optional() @Self() private controlDir: NgControl) {
    if (this.controlDir) {
      this.controlDir.valueAccessor = this;
    }
  }

  ngOnInit() {
    setTimeout(()=>{
      if(this.input){
        this.input.nativeElement.focus();
      }
      if(this.textarea){
        this.textarea.nativeElement.focus();
      }
    },300)
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.variables && this.variables) {
      this.parseVariables();
      this.mentionConfig.items = this.variables;
    } else {
      this.mentionConfig.items = [];
    }
  }
  
  parseVariables() {
    this.mappedVariables = this.variables.reduce((result: VarInfo[], v) => {
      if (!v) {
        return result;
      }
      if (['string', 'number', 'boolean'].includes(v.variableType)) {
        result.push({ name: v.variableName });
      } else if ('objectJson' === v.variableType) {
        let value = JSON.parse(v.dataValue);
        value = typeof value === 'string' ? JSON.parse(value) : value;
        const isList = Array.isArray(value);
        result.push({ name: v.variableName, isList, children: this.parseJsonObject(isList ? value[0] : value) });
      } else if ('objectStructured' === v.variableType && !JSON.parse(v.isList)) {
        result.push({ name: v.variableName, children: this.parseJsonObject(JSON.parse(v.dataValue)[0]) });
      } else if ('objectStructured' === v.variableType && JSON.parse(v.isList)) {
        result.push({ name: v.variableName, isList: true, children: this.parseJsonObject(JSON.parse(v.dataValue)[0]) });
      }
      return result;
    }, []);
  }

  parseInput(input: string): string[] {
    let vInfo: VarInfo;
    let list: VarInfo[] = this.mappedVariables;
    input.split('.').every((vName, index) => {
      if (!vName || !list) {
        return false;
      }
      vInfo = list.find(({ name, isList }) => {
        if (isList) {
          if (!new RegExp(`^${variableNameRegex}${indexAccessRegex}$`).test(vName)) {
            return false;
          }
          return vName.replace(new RegExp(indexAccessRegex), '') === name;
        }
        return name === vName;
      });
      if (vInfo) {
        list = vInfo.children;
        return true;
      }
      return false;
    });
    return vInfo && vInfo.children ? vInfo.children.map(({ name }) => name) : [];
  }

  parseJsonObject(obj): VarInfo[] {
    if (['stirng', 'number', 'boolean', 'undefined', 'function'].includes(typeof obj)) {
      return undefined;
    }
    return Object.entries(obj).map(([name, value]: [string, any]) => {
      if (this.isObject(value)) {
        return { name, children: this.parseJsonObject(value) };
      } else if (Array.isArray(value)) {
        return { name, children: value.length ? this.parseJsonObject(value[0]) : undefined, isList: true, };
      } else {
        return { name };
      }
    });
  }

  isObject(item): boolean {
    return (typeof item === "object" && !Array.isArray(item) && item !== null);
  }

  onChange($event) {
    const value = this.value;
    this.onChangeCallback(value);
  }

  log(key, value) {
    console.log(key, value);
  }

  onBlur() {
    this.onTouchedCallback();
  }

  writeValue(value: number) {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChangeCallback = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouchedCallback = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }
}
