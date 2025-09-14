import { Injectable } from '@angular/core';
import { ThemeService } from 'src/app/provider/theme.service';
import hljs from "highlight.js";
declare var prettier;
declare var prettierPlugins;
@Injectable({
  providedIn: 'root'
})
export class CodeExportService {
  $themeScss: Promise<void>;
  constructor(
    private themeService: ThemeService,
  ) {
    
  }
  getDataSetStr(dataSet) {
    let dataObjStr = '';
    let simpleStr ='';
    let dataStr = '';
    let data = JSON.parse(dataSet.dataValue);
    if (dataSet.variableType === 'objectStructured') {
      let keys = JSON.parse(dataSet.objectValue);
      let keyList: any[] = [];
      for (let j = 0; j < keys.length; j++) {
        keyList.push(keys[j].keyName);
      }
      for (let index = 0; index < data.length; index++) {
        dataObjStr = dataObjStr + `{ `;
        for (let k = 0; k < keys.length; k++) {
          let key = keys[k].keyName;
          if (data[index][key] && keys[k].keyType === 'string') {
            dataObjStr = dataObjStr + `'${keyList[k]}' : '${data[index][key]}' ,`
          }
          else {
            dataObjStr = dataObjStr + `'${keyList[k]}' : ${data[index][key]} ,`
          }
        }
        dataObjStr = dataObjStr + `} ,  `
      }
    }
    else if (['string', 'boolean'].includes(dataSet.variableType)) {
      
      for (let j = 0; j < data.length; j++){
        if (data[j].dataValue) {
          simpleStr = simpleStr + `'${data[j].dataValue}'`
        }
        if (j !== data.length - 1) {
          simpleStr = simpleStr + `,`
        }
      }
    }
    else if (dataSet.variableType === 'number') {
      
      for (let j = 0; j < data.length; j++){
        if (data[j].dataValue) {
          simpleStr = simpleStr + `${data[j].dataValue}`
        }
        if (j !== data.length - 1) {
          simpleStr = simpleStr + `,`
        }
      }
    }
    if (dataSet.isList !== 'false' && dataSet.variableType !== 'objectJson') {
      dataStr = dataStr + `[ `;
    }
    if (dataObjStr.length > 0) {
      dataStr = dataStr + dataObjStr;
    }
    else if (simpleStr.length > 0) {
      dataStr = dataStr + simpleStr;
    }
    else {
      dataStr = dataStr + data;
    }
    if (dataSet.isList !== 'false' && dataSet.variableType !== 'objectJson') {
      dataStr = dataStr + ` ]`;
    }
    return dataStr;
  }
  createFunctionStr(functions, serviceName) {
    let functionList: any[] = [];
    for (let i = 0; i < functions.length; i++) {
      if (functions[i].targetAction !== 'restApi') {
        let str = '';
        let dataStr = '';
        var variable = '';
        let dataObjStr = '';
        if (functions[i].dataSet) {
          dataStr = this.getDataSetStr(functions[i].dataSet);
          variable = variable + `${functions[i].dataSet.variableName} = ${dataStr};`
        }
        let sName = 'service';
        try {
          const sNameArr = serviceName.split('/');
          sName = sNameArr[sNameArr.length - 1].split('.')[0] + 'Service';
        }
        catch (e) { }
        str = str + `\n\t public ${functions[i].name}(`;
        if (functions[i].parameters) {
          var paramsArr = JSON.parse(functions[i].parameters);
          for (let j = 0; j < paramsArr.length; j++) {
            str = str + `${paramsArr[j].name} : ${paramsArr[j].type}`;
            if (j < paramsArr.length - 1) {
              str = str + ','
            }
          }
        } else {
          '';
        }
        if (functions[i].dataSet?.variableName){
          str = str + `)\n\t{
          return(this.${functions[i].dataSet.variableName});\n\t}\n`;
        }
        else {
          str = str + `)\n\t{
            return null;\n\t}\n`;
        }
        let str2 = { string: str, variable: variable };
        functionList.push(str2);
      }
    }
    return functionList;
  }
  createRestApiStr(functions) {
    let functionList: any[] = [];
    for (let i = 0; i < functions.length; i++) {
      let obj;
      if (functions[i].targetAction === 'restApi') {
        var str = '';
        var paramStr = '';
        var headerStr = '';
        var fnParam = '';
        var options = '';
        var variables = '';
        var param = JSON.parse(functions[i].requestParams);
        var header = JSON.parse(functions[i].requestHeaders);
        if (param.length > 0) {
          paramStr = paramStr + `const paramStr${i} = {\n`;
          for (let i = 0; i < param.length; i++) {
            if (param[i].key !== '' && param[i].value !== '') {
              if (i !== 0) {
                paramStr = paramStr + `, `;
              }
              fnParam = fnParam + `${param[i].key},`
              paramStr = paramStr + `${param[i].key} : '${param[i].value}' `;
            }
          }
          paramStr = paramStr + `}\n`;
          variables = variables + paramStr;
        }
        if (header.length > 0) {
          headerStr = headerStr + `const headerStr${i} = new HttpHeaders()`;
          for (let i = 0; i < header.length; i++) {
            if (header[i].key !== '' && header[i].value !== '') {
        
              if (i == header.length - 1) {
                headerStr = headerStr + `.set('${header[i].key}' , '${header[i].value}');\n `;
              }
              else {
                headerStr = headerStr + `.set('${header[i].key}' , '${header[i].value}') `;
              }
            }
          }
          variables = variables + headerStr;
        }
        if (paramStr.length > 0) {
          options = options + `{ params : this.paramStr${i} }`;
        }
        if (headerStr.length > 0) {
          options = options + `{ headers : this.headerStr${i} }`;
        }
        if (paramStr.length > 0 && headerStr.length > 0) {
          options = `{ params : this.paramStr${i} , headers : this.headerStr${i} }\n`;
        }
        let url = functions[i].apiURL;
        variables = variables + `apiUrl${i} = '${url}';\n`;
        if (options.length > 0) {
          variables = variables + `const options${i} = ${options};\n`
        }
        if (functions[i].apiMethod === 'get') {
          str = str + `${functions[i].name}(`;
        }
        if (functions[i].apiMethod === 'post') {
          str = str + `${functions[i].name}(`;
        }
        if (functions[i].apiMethod === 'put') {
          str = str + `${functions[i].name}(`;
        }
        if (functions[i].apiMethod === 'delete') {
          str = str + `${functions[i].name}(`;
        }
        if (fnParam.length > 0) {
          str = str + `${fnParam}`;
        }
        str = str + `) {\n`;
        let optionsStr = variables.includes(`options${i} =`) ? `, this.options${i}` : '';
        str = str + `return this.http.${functions[i].apiMethod}(this.apiUrl${i}${optionsStr});\n}`;
    
        obj= { string: str, variable: variables };
        functionList.push(obj);
      }
    }
    return functionList;
  }
  codeGeneration(str, serviceName, functions) {
    var codeStr = '';
    codeStr = codeStr +  this.addImports(str.string);
    codeStr = codeStr + this.addVariables(str, serviceName);
    codeStr = codeStr + str.string;
    codeStr = codeStr + `\n}`;
    return this.prettifyScript(codeStr);
  }
  addImports(str) {
    var codeStr = '';
    var httpStr = '';
    codeStr = codeStr + `import { Injectable } from '@angular/core';\n`;
    if (str.includes('http')) {
      codeStr = codeStr + `import { HttpClient, HttpHeaders } from '@angular/common/http';\n`;
      httpStr = `private http: HttpClient`
    }
    return codeStr;
  }
  prettifyScript(codeStr) {
      codeStr = prettier.format(codeStr, {
      parser: "typescript",
      plugins: prettierPlugins,
      trailingComma : "none"
      });
    return codeStr;
  }
  addVariables(str, name) {
    var codeStr = '';
    var httpStr = '';
    if (str.string.includes('http')) {
      httpStr = `private http: HttpClient`
    }
    codeStr = codeStr + `@Injectable({ providedIn: 'root' })\n export class ${name} {\n\t`;
    if (str.variable) {
      codeStr = codeStr + str.variable;
    }
    codeStr = codeStr + `\nconstructor(`;
    if (httpStr.length > 0) {
      codeStr = codeStr + `${httpStr}`;
    }
    codeStr = codeStr + `){}\n`;
    return codeStr;
  }
  highlight(scss: string) {
    return hljs.highlightAuto(scss, ["scss"]).value;
  }
  getThemeStr(theme) {
    let source = this.themeService.getTemplate(theme);
    return source;
  }
  async compileScssTheme(src: string) {
    await this.$themeScss;
    src = src.replace("@include angular-material-theme($altTheme);", "");
    return this.themeService.compileScss(src);
  }
}
