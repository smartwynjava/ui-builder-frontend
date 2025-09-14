import { Injectable, Injector } from "@angular/core";
import { AngularMaterialData } from "../../angularMaterialData";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { FormControlCodeGeneratorService } from "../../code-generator/form-control-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { WidgetUtilsService } from "../../widget-utils.service";
import {
  AttributeService,
  CommonAttributeName,
  defaultVariableData,
  GlobalAttributeName,
  PropertiesSubType,
} from "../attributes.service";
import { IWidget } from "../IWidget";
import { PropertiesService } from "../properties.service";
import { StyleService } from "../styles.service";
import { widgetBaseClass } from "../widgetBaseClass";
import { WidgetTag } from "../tag";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
import { MatIconsWidget } from "../mat-icon";
import { constants } from "src/app/models/constants";

@Injectable({ providedIn: "root" })
export class TreeWidget {
  exp: any = "";
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private propService: PropertiesService,
    private widgetUtilsService: WidgetUtilsService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private markupGeneratorUtil: MarkupGeneratorUtilService,
    public injector: Injector,
    private iconWidget: MatIconsWidget
  ) { }

  getTags(): WidgetTag {
    return {
      matTree: {
        cssClassName: ".matTree-",
        type: "simple",
        tagName: "",
      },
      matTreeNode: {
        cssClassName: ".matTreeNode-",
        type: "simple",
        tagName: "MatTreeNode",
      },
      options: {
        cssClassName: ".item-",
        type: "simple",
        tagName: "Options",
      },
    };
  }

  getPanels() {
    return [
      {
        name: "Mat Tree",
        propType: "matTreeProp",
        value: [],
      },
      {
        name: "Mat Tree Node",
        propType: "matTreeNodeProp",
        value: [],
      },
      {
        name: "General",
        propType: "globalProp",
        value: [],
      },
    ];
  }

  getWidgetObj = (objId) => {
    const treeObj = { ...this.getObj(objId) };
    const tags = this.getTags();
    const aTags = { ...tags };
    const globalAttributes = [GlobalAttributeName.FORM_CONTROL];
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let iconProps = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    let postIconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let postIconProps = JSON.parse(JSON.stringify(postIconObj.properties));
    let postIconAccess = JSON.parse(JSON.stringify(postIconObj.accessibility));
    let postIconBehavior = JSON.parse(JSON.stringify(postIconObj.behavior));
    treeObj.properties = [
      ...treeObj.properties,
      ...globalAttributesObjectArray,
      ...(this.attributeService.getGlobalTags(objId, aTags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...this.propService.getNestedWidgetProps(iconProps, objId, 'ExpandIcon'),
      ...this.propService.getNestedWidgetProps(iconBehavior, objId, 'ExpandIcon'),
      ...this.propService.getNestedWidgetProps(iconAccess, objId, 'ExpandIcon'),
      ...this.propService.getNestedWidgetProps(postIconProps, objId, 'CollapseIcon'),
      ...this.propService.getNestedWidgetProps(postIconBehavior, objId, 'CollapseIcon'),
      ...this.propService.getNestedWidgetProps(postIconAccess, objId, 'CollapseIcon'),
    ];
    return treeObj;
  };

  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "park",
        label: "Tree",
      },
      formField: true,
      type: "tree",
      id: objId,
    };
  }

  getCode(field, type, formGroup, childrenData): string {
    const childCodeService = this.injector.get(AngularMaterialData);
    return `
      <mat-tree [dataSource]="dataSource${field.id}" [treeControl]="${field.btnDirective == 'mat-flat' ? 'treeControl' + field.id : 'nestedTreeControl' + field.id}" 
      class="${this.codeGeneratorUtilsService.getClassFromTag(
      this.getTags(),
      ""
    )}${field.id} ${field.class ? field.class : ""}"
      ${this.codeGeneratorUtilsService.addStyle(field, "")}
      ${this.eventsCodeGeneratorService.generateEventString(field, "", "")}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, "", "")}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, "", "")}>
      <mat-tree-node
      *matTreeNodeDef="let node"
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), "MatTreeNode")}${field.id} ${field.class ? field.class : ""}"
      ${this.codeGeneratorUtilsService.addStyle(field, "MatTreeNode")}
      ${this.eventsCodeGeneratorService.generateEventString(field, "", "MatTreeNode")}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, "", "MatTreeNode")}
      [matTreeNodePaddingIndent]="node.matTreeNodePaddingIndent"
      [matTreeNodePadding]="node.matTreeNodePadding"
      >
        ${ field.btnDirective === "mat-flat" ? "node.name" : (field?.optionDisplayKey ? "{{node" + (field?.optionDisplayKey).slice(4) + "}}" : '') }
         ${this.markupGeneratorUtil.getControlsStr(field.value[0].value,childCodeService)}
      </mat-tree-node>
       ${this.getNodeHasChildData(field, childrenData)}
    </mat-tree>
    `;
  }

  getNodeHasChildData(field, child) {
    const childCodeService = this.injector.get(AngularMaterialData);
    if (field.btnDirective === "mat-flat") {
      return `
    <mat-tree-node
    *matTreeNodeDef="let node; when: hasChild${field.id}"
    [matTreeNodePaddingIndent]="node.matTreeNodePaddingIndent"
    [matTreeNodePadding]="node.matTreeNodePadding"
  >
  <button
    mat-icon-button
    matTreeNodeToggle
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "matTreeNodeToggleRecursive")}
    [disabled]="node.disabled">
    <mat-icon class="mat-icon-rtl-mirror">
      {{ treeControl${field.id}.isExpanded(node) ? "${field?.expandIcon ? field?.expandIcon : ''}" : "${field?.collapseIcon ? field?.collapseIcon : ''}" }}
    </mat-icon>
  </button>
  {{ node.name }}
   ${this.markupGeneratorUtil.getControlsStr(field.value[1].value, childCodeService)}
   </mat-tree-node>
    `;
    } else {
      return `<mat-nested-tree-node
      *matTreeNodeDef="let node; when: hasChildNested${field?.id}"
      [matTreeNodePaddingIndent]="node.matTreeNodePaddingIndent"
      [matTreeNodePadding]="node.matTreeNodePadding"
    >
        <button
          mat-icon-button
          matTreeNodeToggle
          [disabled]="node.disabled"
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "matTreeNodeToggleRecursive")}>
          <mat-icon class="mat-icon-rtl-mirror">
            {{
              nestedTreeControl${field.id}.isExpanded(node) ? "${field?.expandIcon ? field?.expandIcon : ''}" : "${field?.collapseIcon ? field?.collapseIcon : ''}"
            }}
          </mat-icon>
        </button>
        ${field?.optionDisplayKey ? "{{node" + (field?.optionDisplayKey).slice(4) + "}}" : ''}
        ${this.markupGeneratorUtil.getControlsStr(field.value[1].value, childCodeService)}
      <div
        [class.example-tree-invisible]="!nestedTreeControl${field.id}.isExpanded(node)" role="group">
        <ng-container matTreeNodeOutlet></ng-container>
      </div>
    </mat-nested-tree-node>`
    }
  }
  private getObj(objId) {
    return {
      id: objId,
      type: "tree",
      label: "Tree",
      inputType: "tree",
      draggable: false,
      dataValue: null,
      dataAttr: null,
      dir: "ltr",
      dirname: null,
      forForm: null,
      width: null,
      borderRadius: null,
      step: null,
      autocomplete: false,
      autofocus: false,
      hidden: false,
      matTreeNodeToggle: false,
      customIcon: "",
      matTreeNodePadding: null,
      customId: objId,
      customName: "tree" + objId,
      formControl: "tree" + objId,
      matTreeNodePaddingIndent: null,
      matTreeNodeToggleRecursive: false,
      floatLabel: "auto",
      btnDirective: "mat-flat",
      ngIF: null,
      //to make tree selectable initially when tree is dropped
      css: {
        tree:
        {
          "1440": {
            paddingBottom: "20px",
            paddingLeft: "20px",
            paddingRight: "20px",
            paddingTop: "20px"
          }
        }
      },
      tags: this.getTags(),
      data: [],
      options: [],
      defaultTabIndex: null,
      isExpanded: false,
      tagEvent: "MatTreeNode",
      tagStyle: "MatTreeNode",
      collapseIcon: "chevron_right",
      expandIcon: "expand_more",
      behavior: [
        {
          name: "draggable",
          type: "checkbox",
          label: "Draggable",
          value: false,
          changeableKey: "draggable",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
          variable: { ...defaultVariableData },
        },

        {
          name: "autofocus",
          type: "checkbox",
          label: "Autofocus",
          value: false,
          changeableKey: "autofocus",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
          variable: { ...defaultVariableData },
        },
        {
          name: "hidden",
          type: "checkbox",
          label: "Hidden",
          value: false,
          changeableKey: "hidden",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
          variable: { ...defaultVariableData },
        },
      ],
      sideBarToolData: {
        image: "park",
        label: "Tree",
      },
      properties: [
        {
          name: "datasource",
          value: [],
          label: "dataSource",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "datasource",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "matTreeProp",
          variable: { ...defaultVariableData },
          list: "list",
        },
        // {
        //   name: "customIcon",
        //   type: "input",
        //   label: "customIcon",
        //   inputType: "text",
        //   value: "",
        //   changeableKey: "customIcon",
        //   linkVariable: true,
        //   from: "rightSideBar",
        //   id: objId,
        //   propType: "matTreeProp",
        //   variable: { ...defaultVariableData },
        // },
        {
          name: "btnDirective",
          value: "mat-flat",
          label: "directive",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "btnDirective",
          id: objId,
          from: "rightSideBar",
          options: ["mat-flat", "mat-nested"],
          propType: "matTreeProp",
        },
        {
          name: "children",
          type: "input",
          label: "Options Children",
          inputType: "text",
          value: "",
          changeableKey: "children",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matTreeNodeProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "optionDisplayKey",
          value: "",
          label: "optionDisplayKey",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "optionDisplayKey",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          variable: { ...defaultVariableData },
          propType: "matTreeNodeProp",
        },
        {
          name: "matTreeNodePaddingIndent",
          value: "",
          label: "MatTreeNodePaddingIndent",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "matTreeNodePaddingIndent",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          variable: { ...defaultVariableData },
          propType: "matTreeNodeProp",
        },
        // {
        //   name: "indentUnits",
        //   value: null,
        //   label: "indentUnits",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: true,
        //   changeableKey: "indentUnits",
        //   id: objId,
        //   readonly: false,
        //   from: "rightSideBar",
        //   variable: { ...defaultVariableData },
        //   propType: "matTreeNodeProp",
        // },
        {
          name: "matTreeNodePadding",
          value: "",
          label: "MatTreeNodePadding",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "matTreeNodePadding",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          variable: { ...defaultVariableData },
          propType: "matTreeNodeProp",
        },
        {
          name: "nodeDisabled",
          type: "input",
          label: "Disabled",
          inputType: "text",
          value: "",
          changeableKey: "nodeDisabled",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matTreeNodeProp",
          variable: { ...defaultVariableData },
        },

        // {
        //   name: "disabledNested",
        //   type: "checkbox",
        //   label: "Disabled",
        //   value: false,
        //   changeableKey: "disabledNested",
        //   linkVariable: true,
        //   from: "rightSideBar",
        //   id: objId,
        //   propType: "matTreeNestedNodeProp",
        //   variable: { ...defaultVariableData },
        // },
        // {
        //   name: "matTreeNodeToggle",
        //   type: "checkbox",
        //   label: "matTreeNodeToggle",
        //   value: false,
        //   changeableKey: "matTreeNodeToggle",
        //   linkVariable: true,
        //   from: "rightSideBar",
        //   id: objId,
        //   propType: "matTreeNestedNodeProp",
        //   variable: { ...defaultVariableData },
        // },
        {
          name: "matTreeNodeToggleRecursive",
          value: false,
          label: "matTreeNodeToggleRecursive",
          type: "checkbox",
          linkVariable: true,
          changeableKey: "matTreeNodeToggleRecursive",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          variable: { ...defaultVariableData },
          propType: "matTreeNodeProp",
        },
        {
          id: objId,
          name: 'expandIcon',
          label: 'Expand Icon',
          changeableKey: 'expandIcon',
          value: "expand_more",
          propType: 'matTreeNodeProp',
          linkVariable: true,
          tag: "ExpandIcon",
          type: 'input',
          inputType: 'text',
          readonly: false,
          list: 'simple',
          from: "rightSideBar",
          variable: { ...defaultVariableData }
        },
        {
          id: objId,
          name: 'collapseIcon',
          label: 'Collapse Icon',
          changeableKey: 'collapseIcon',
          value: "chevron_right",
          propType: 'matTreeNodeProp',
          linkVariable: true,
          type: 'input',
          tag: "CollapseIcon",
          inputType: 'text',
          readonly: false,
          list: 'simple',
          from: "rightSideBar",
          variable: { ...defaultVariableData }
        },
        // {
        //   name: "isExpandedNested",
        //   type: "checkbox",
        //   label: "isExpanded",
        //   value: false,
        //   changeableKey: "isExpandedNested",
        //   linkVariable: true,
        //   from: "rightSideBar",
        //   id: objId,
        //   propType: "matTreeNestedNodeProp",
        //   variable: { ...defaultVariableData },
        // },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "MatTreeNode",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: "item.tagLabel",
          optionDisplayKey: "item.tagName",
          options: [
            { tagLabel: "MatTree", tagName: "mat-tree" },
            { tagLabel: "MatTreeNode", tagName: "mat-tree-node" },
            // { tagLabel: "MatNestedTreeNode", tagName: "mat-nested-tree-node" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Styles for tag",
          value: "MatTreeNode",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: "item.tagLabel",
          optionDisplayKey: "item.tagName",
          options: [
            { tagLabel: "MatTree", tagName: "mat-tree" },
            { tagLabel: "MatTreeNode", tagName: "mat-tree-node" },
            // { tagLabel: "MatNestedTreeNode", tagName: "mat-nested-tree-node" },
          ],
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatTreeNode",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: "item.tagLabel",
          optionDisplayKey: "item.tagName",
          options: [
            { tagLabel: "MatTree", tagName: "mat-tree" },
            { tagLabel: "MatTreeNode", tagName: "mat-tree-node" },
            // { tagLabel: "MatNestedTreeNode", tagName: "mat-nested-tree-node" },
          ],
        },
      ],
      value: [
        {
          type: "simpleNodeChilds",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Simple Nodes Content",
          },
          subTag: true,
        },
        {
          type: "nestedNodeChilds",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Nested Nodes Content",
          },
          subTag: true,
        },
      ],
      accessibility: [
      ],
    };
  }
  getScript(field, scriptData): string {
    // if (scriptData.indexOf("MatTreeFlatDataSource, MatTreeFlattener, MatTreeNestedDataSource, FlatTreeControl ,NestedTreeControl") < 0) {
    //   const importStr = `import {MatTreeFlatDataSource, MatTreeFlattener, MatTreeNestedDataSource, FlatTreeControl ,NestedTreeControl } from '@angular/material/tree';\n`
    //   scriptData = importStr +scriptData;
    // }
    let id = field?.id;
    let treeControl = `
          ${field.btnDirective == 'mat-flat' ? this.getTreeControlAndFlattenerStr(field, id) : this.getTreeNestedControlStr(field,id)}
          
          `
    let dataSourceProp = field.properties.find(prop => prop.changeableKey == 'datasource');
    if (!!dataSourceProp) {
      let value = dataSourceProp.value;
      value = value.replace("{{", "")
      value = value.replace("}}", "");
      scriptData = this.appendInFunctionStr(scriptData, `this.dataSource${id}.data = this.${value};`);;
    }
    if (scriptData.includes(constants.editableTreePart1)) {
      scriptData = scriptData.replace(constants.editableTreePart2, `\n\t${treeControl}\n\t${constants.editableTreePart2}`);
    } else {
      scriptData = scriptData.replace(constants.editableMsgPart1, `${constants.editableMsgPart1}\n\t${constants.editableTreePart1}\n\t${treeControl}\n\t${constants.editableTreePart2}`);
    }
    return scriptData;
  }
  appendInFunctionStr(scriptData, str) {
    if (scriptData.indexOf(constants.functionCallPart1) < 0 && scriptData.indexOf(constants.functionCallPart2) >= 0) {
      scriptData = scriptData.replace(constants.functionNeedleStart, constants.functionNeedleStart + '\n' + constants.functionCallPart1);
    }
    if (scriptData.indexOf(constants.functionCallPart1) < 0 && scriptData.indexOf(constants.functionCallPart2) < 0) {
      scriptData = scriptData.replace(constants.functionNeedleStart, constants.functionNeedleStart + '\n' + constants.functionCallPart1 + '\n' + constants.functionCallPart2 + '\n');
    }
    return str ? scriptData
      .replace(constants.nonEditableFunctionCall, `${constants.nonEditableFunctionCall} \n ${str}\n`)
      : scriptData;
  }
  getTreeControlAndFlattenerStr(field, id) {
    return `private _transformer${id} = (item: any, level: number) => {
            return {
              name: ${field.optionDisplayKey},
              expandable:!!${field.children},
              disabled: ${!!field.nodeDisabled},
              matTreeNodePaddingIndent: ${this.getPaddingIndent(field) },
              matTreeNodePadding: '${field.matTreeNodePadding ? field.matTreeNodePadding : ''}',
              level: level,
            }
          }
          treeControl${id} = new FlatTreeControl<any>(
            item => item.level,
            item => item.expandable,
          );
          treeFlattener${id} = new MatTreeFlattener(
            this._transformer${id},
            item => item.level,
            item => item.expandable,
            item => item.children,
          );
          dataSource${id} = new MatTreeFlatDataSource(this.treeControl${id}, this.treeFlattener${id});
          hasChild${id} = (_: number, item: any) => item.expandable;
          hasNoContent${id} = (_: number, _item: any) => _item.name === '';
          `
  }
  getPaddingIndent(field) {
    let property = field?.properties.filter(prop => prop.changeableKey == "matTreeNodePaddingIndent")[0];
    if (property.variable.variableType == "expression") {
      return field?.matTreeNodePaddingIndent
    }
    return field?.matTreeNodePaddingIndent ? "'" + field?.matTreeNodePaddingIndent + "'" : "\'\'"
  }
  getTreeNestedControlStr(field,id) {
    return `nestedTreeControl${id} = new NestedTreeControl<any>(
            item => ${field?.children ? "item" + (field?.children).slice(4) : "item"},
          );
          dataSource${id} = new MatTreeNestedDataSource<any>();
          hasChildNested${id} = (_: number, item: any) => ${field?.children ? "!!item" + (field?.children).slice(4): "''"};
          `
  }
  getRenderingProps = () => {
    return [
      "floatLabel",
      "label",
      "labelNested",
      "isExpandedNested",
      "dirname",
      "disableripple",
      "draggable",
      "hidden",
      "translate",
      "optionDisplayItemKey",
      "options",
      "autofocus",
      "template",
      "tabindex",
      "dir",
      "nodeDisabled",
      "lang",
      "forForm",
      "inputType",
      "autocomplete",
      "children",
      "formControl",
      "id",
      "type",
      "name",
      "formField",
      "customIcon",
      "customId",
      "parentId",
      "columnIndex",
      "style",
      "class",
      "ngIF",
      "matTreeNodeToggle",
      "customName",
      "selectedValueKey",
      "matTreeNodePaddingIndent",
      "matTreeNodePadding",
      "optionDisplayKey",
      "role",
      "ariaLabel",
      "ariaLabelledby",
      "indentUnits",
      "styleMatNestedTreeNode",
      "classMatNestedTreeNode",
      "styleMatTreeNode",
      "classMatTreeNode",
      "matTreeNodeToggleRecursive",
      "btnDirective",
      "ariaDescribedby",
      "data",
      "datasource",
      "isExpanded",
      "defaultTabIndex",
      "level",
    ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  };

  getClasses(id: string): string[] {
    let classes: string[] = [
      "matTree-",
      "matTreeNode-",
      "item-"
    ]
    return classes.map(cls => { return cls + id });
  }
}