import { ServiceService } from './service.service';
import { Injectable } from '@angular/core';
import { ManageControls } from './manageControlsApi';
import { ControlService } from './control.service';
@Injectable({providedIn: 'root'})
export class EndPoints {

  constructor(
    private service: ServiceService,
    private manageControl: ManageControls,
    private manageControls: ControlService
  ) {

  }
  endPointObj = {
    createPage: 'page',
    signup: 'signup',
    login: 'login',
    createProject: 'project',
    getProjectList: 'project/get-by-client/',
    deleteProject: 'project/',
    editProject: 'project/',
    getPageList: 'page/',
    deletePage: 'page/',
    getProjectDetail: 'project/details/',
    updateProjectDetail: 'project/',
    addNote: 'note',
    getNotesList: 'note/',
    updatePageDetail: 'page/',
    saveControls: 'control',
    getControls: 'control/',
    updateControl: 'control/',
    deleteControl: 'control/',
    getWholeProjectData: 'control/details/',
    addVariable: 'variable',
    getPageVariable: 'variable/details/',
    deleteVariable: 'variable/',
    editVariable: 'variable/',
    writeInFile: 'page/write-in-file',
    publishHtmlCssTs: 'page/publish-html-css-ts',
    saveScriptString: 'page/save-script-string',
    saveCssString:"page/save-css",
    getCssString:"page/get-css-string",
    getScriptString: 'page/get-script-string',
    returnMethod: 'page/return-method-names',
    getServiceFileList: 'page/get-service.ts-files',
    getMethodList: 'page/get-methods-from-service-file',
    createTheme: 'theme',
    getThemeList: 'theme/client/',
    deleteTheme: 'theme/',
    editTheme: 'theme/',
  };

  pageLayouts = [
    {
      image: 'assets/images/blank-canvas@3x.png',
      text: 'Blank Canvas',
      layoutName: 'blank'
    },
    {
      image: 'assets/images/header-content-footer@3x.png',
      text: 'Header, Content, Footer',
      layoutName: 'HCF'
    },
    {
      image: 'assets/images/topnav@3x.png',
      text: 'Topnav, Header, Content, Footer',
      layoutName: 'THCF'
    },
    {
      image: 'assets/images/leftnav@3x.png',
      text: 'Leftnav, Header, Content, Footer',
      layoutName: 'LHCF'
    },
    {
      image: 'assets/images/leftnav1@3x.png',
      text: 'Topnav, Leftnav, Header, Content, Footer',
      layoutName: 'TLHCF'
    },
    {
      image: 'assets/images/topnav-leftnav-rightnav@3x.png',
      text: 'Topnav, Leftnav, Rightnav, Header, Content, Footer',
      layoutName: 'TLRHCF'
    }
  ];

  createLayout(pageData, projectId) {
    switch (pageData.pageLayout) {
      case 'HCF':
        this.createLayoutHCF(pageData, projectId);
        break;
      case 'THCF':
        this.createLayoutTHCF(pageData, projectId);
        break;
      case 'LHCF':
        this.createLayoutLHCF(pageData, projectId);
        break;
      case 'TLHCF':
        this.createLayoutTLHCF(pageData, projectId);
        break;
      case 'TLRHCF':
        this.createLayoutTLRHCF(pageData, projectId);
        break;
    }
    if (pageData.viewType === 'FORM') {
      this.saveFormControl(pageData, projectId);
    }
  }

  createLayoutHCF(pageData, projectId) {
    const arr = [];
    let objId = new Date().getTime();
    arr.push({
      type: "grid",
      sideBarToolData: {
        image: "assets/images/GridLine@2x.png",
        label: "Grid"
      },
      column: 1,
      rows: 4,
      rowHeight: 101,
      formField: true,
      id: objId,
      value: [
        {value: [], cols: 1, type: 'gridTile', rows: 1, id: objId + 1, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 4, id: objId + 2, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 1, id: objId + 3, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]}
      ],
      properties: [
        {
          name: "grid",
          value: 4,
          label: "columns per row",
          type: "select",
          inputType: "text",
          changeableKey: "column",
          id: objId,
          from: "rightSideBar",
          options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          propType: 'attribute'
        },
        {
          name: "height",
          value: 101,
          label: "Row height",
          type: "input",
          inputType: "number",
          changeableKey: "rowHeight",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          componentType: 'rowHeight',
          propType: 'attribute'
        },
        {
          name: 'grid',
          type: "button",
          class: "",
          id: objId,
          color: "primary",
          label: "Add grid cell",
          from: "rightSideBar",
          propType: 'attribute'
        }
      ]
    });
    this.service.draggedArray.next(arr);
    this.saveControlApiCall(pageData, arr, projectId);
  }

  createLayoutTHCF(pageData, projectId) {
    const arr = [];
    let objId = new Date().getTime();
    arr.push({
      type: "grid",
      sideBarToolData: {
        image: "assets/images/GridLine@2x.png",
        label: "Grid"
      },
      column: 1,
      rows: 1,
      rowHeight: 80,
      formField: true,
      id: objId,
      value: [
        {value: [], cols: 1, type: 'gridTile', rows: 1, id: objId + 1, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 1, id: objId + 2, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 4, id: objId + 3, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 1, id: objId + 4, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 4,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 4,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]}
      ],
      properties: [
        {
          name: "grid",
          value: 4,
          label: "columns per row",
          type: "select",
          inputType: "text",
          changeableKey: "column",
          id: objId,
          from: "rightSideBar",
          options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          propType: 'attribute'
        },
        {
          name: "height",
          value: 101,
          label: "Row height",
          type: "input",
          inputType: "number",
          changeableKey: "rowHeight",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          componentType: 'rowHeight',
          propType: 'attribute'
        },
        {
          name: 'grid',
          type: "button",
          class: "",
          id: objId,
          color: "primary",
          label: "Add grid cell",
          from: "rightSideBar",
          propType: 'attribute'
        }
      ]
    });
    this.service.draggedArray.next(arr);
    this.saveControlApiCall(pageData, arr, projectId);
  }

  createLayoutLHCF(pageData, projectId) {
    const arr = [];
    let objId=new Date().getTime();
    arr.push({
      type: "grid",
      sideBarToolData: {
        image: "assets/images/GridLine@2x.png",
        label: "Grid"
      },
      column: 5,
      rows: 4,
      rowHeight: 101,
      formField: true,
      id: objId,
      value: [
        {value: [], cols: 5, type: 'gridTile', rows: 1, id: objId + 1, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 5,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 4, id: objId + 2, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 4, type: 'gridTile', rows: 4, id: objId + 3, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 4,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 5, type: 'gridTile', rows: 1, id: objId + 4, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 5,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 4,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]}
      ],
      properties: [
        {
          name: "grid",
          value: 4,
          label: "columns per row",
          type: "select",
          inputType: "text",
          changeableKey: "column",
          id: objId,
          from: "rightSideBar",
          options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          propType: 'attribute'
        },
        {
          name: "height",
          value: 101,
          label: "Row height",
          type: "input",
          inputType: "number",
          changeableKey: "rowHeight",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          componentType: 'rowHeight',
          propType: 'attribute'
        },
        {
          name: 'grid',
          type: "button",
          class: "",
          id: objId,
          color: "primary",
          label: "Add grid cell",
          from: "rightSideBar",
          propType: 'attribute'
        }
      ]
    });
    this.service.draggedArray.next(arr);
    this.saveControlApiCall(pageData, arr, projectId);
  }

  createLayoutTLHCF(pageData, projectId) {
    const arr = [];
    let objId = new Date().getTime();
    arr.push({
      type: "grid",
      sideBarToolData: {
        image: "assets/images/GridLine@2x.png",
        label: "Grid"
      },
      column: 5,
      rows: 4,
      rowHeight: 101,
      formField: true,
      id: objId,
      value: [
        {value: [], cols: 5, type: 'gridTile', rows: 1, id: objId + 1, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 5,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 5, type: 'gridTile', rows: 1, id: objId + 2, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 5,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 4, id: objId + 3, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 4, type: 'gridTile', rows: 4, id: objId + 4, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 4,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 4,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 4,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 5, type: 'gridTile', rows: 1, id: objId + 5, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 5,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 5,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 5,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]}
      ],
      properties: [
        {
          name: "grid",
          value: 5,
          label: "columns per row",
          type: "select",
          inputType: "text",
          changeableKey: "column",
          id: objId,
          from: "rightSideBar",
          options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          propType: 'attribute'
        },
        {
          name: "height",
          value: 101,
          label: "Row height",
          type: "input",
          inputType: "number",
          changeableKey: "rowHeight",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          componentType: 'rowHeight',
          propType: 'attribute'
        },
        {
          name: 'grid',
          type: "button",
          class: "",
          id: objId,
          color: "primary",
          label: "Add grid cell",
          from: "rightSideBar",
          propType: 'attribute'
        }
      ]
    });
    this.service.draggedArray.next(arr);
    this.saveControlApiCall(pageData, arr, projectId);
  }

  createLayoutTLRHCF(pageData, projectId) {
    const arr = [];
    let objId = new Date().getTime();
    arr.push({
      type: "grid",
      sideBarToolData: {
        image: "assets/images/GridLine@2x.png",
        label: "Grid"
      },
      column: 5,
      rows: 4,
      rowHeight: 101,
      formField: true,
      id: objId,
      value: [
        {value: [], cols: 5, type: 'gridTile', rows: 1, id: objId + 1, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 5,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 1,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 4, id: objId + 2, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 2,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 3, type: 'gridTile', rows: 4, id: objId + 3, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 3,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 3,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 1, type: 'gridTile', rows: 4, id: objId + 4, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 4,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 4,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 4,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]},
        {value: [], cols: 5, type: 'gridTile', rows: 1, id: objId + 5, colColor: 'lightblue',
          properties: [
          {
            name: "cellCol",
            value: 5,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId + 5,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId + 5,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
        ]}
      ],
      properties: [
        {
          name: "grid",
          value: 5,
          label: "columns per row",
          type: "select",
          inputType: "text",
          changeableKey: "column",
          id: objId,
          from: "rightSideBar",
          options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
          propType: 'attribute'
        },
        {
          name: "height",
          value: 101,
          label: "Row height",
          type: "input",
          inputType: "number",
          changeableKey: "rowHeight",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          componentType: 'rowHeight',
          propType: 'attribute'
        },
        {
          name: 'grid',
          type: "button",
          class: "",
          id: objId,
          color: "primary",
          label: "Add grid cell",
          from: "rightSideBar",
          propType: 'attribute'
        }
      ]
    });
    this.service.draggedArray.next(arr);
    this.saveControlApiCall(pageData, arr, projectId);
  }

  saveFormControl(pageData, projectId) {
    const objId = new Date().getTime();
    const arr = [{
      type: "form",
      formField: true,
      sideBarToolData: {
        image: "assets/images/GridLine@2x.png",
        label: "Form"
      },
      description: null,
      key: null,
      name: 'form' + objId,
      id: objId,
      value: [
      ],
      properties: [
        {
          name: "name",
          value: 'form' + objId,
          label: "Name",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "name",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'attribute'
        },
        {
          name: "key",
          value: null,
          label: "Key",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "key",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'attribute'
        },
        {
          name: "description",
          value: null,
          label: "Description",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "description",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'attribute'
        }
      ]
    }];
    this.service.draggedArray.next(arr);
    this.saveControlApiCall(pageData, arr, projectId);
  }

  saveControlApiCall(pageData, controlData, projectId) {
    const apireq = {
      controlDescription: JSON.stringify(controlData).replace(/"/gi, "'"),
      pageId: pageData.pid,
      projectId: Number(projectId)
    };
    this.manageControls.createControl(apireq);
  }
}
