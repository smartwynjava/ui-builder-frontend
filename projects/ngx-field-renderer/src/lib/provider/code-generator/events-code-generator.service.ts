import { Injectable } from "@angular/core";


@Injectable({
  providedIn: 'root'
})
export class EventsCodeGeneratorService {

  eventObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyDownMatFormField', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll',
    'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'dateInput', 'dateChange', 'compareWith', 'onSubmit', 'contentChanged', 'backdropClick',
    'openedChange', 'selectionChange', 'closed', 'optionSelected',
    'optionActivated', 'changeR', 'changeC', 'changeChip', 'interacted', 'changeT', 'toggleChange',

  ];
  chipAutoEventObj = ['optionSelectedChip']
  tabGroupEventObj = ['focusChange', 'selectedIndexChange', 'selectedTabChange', 'animationDone',];
  navGroupEventObj = ['indexFocused', 'selectFocusedIndex']
  paginationEventObj = ['page']
  leftSideNavObj = ['closedStartLeft', 'onPositionChangedLeft', 'openedChangeLeft', 'openedStartLeft']
  rightSideNavObj = ['closedStartRight', 'onPositionChangedRight', 'openedChangeRight', 'openedStartRight']
  pickerEventObj = ['closedStream', 'openedStream', 'monthSelected', 'yearSelected', 'viewChanged'];
  rangePickerEventObj = ['closedStreamDateRangePicker', 'openedStreamDateRangePicker', 'monthSelectedDateRangePicker', 'yearSelectedDateRangePicker', 'viewChangedDateRangePicker'];
  startDateEventObj = [
    'dateInputStart', 'dateChangeStart'
  ]
  datePickerInputEventObj = [
    'dateInputInput', 'dateChangeInput'
  ]
  radioEventObj = ['changeRadio',]
  groupEventObj = ['changeRadioG',]
  toggleEventObj = ['changeT', 'toggleChange']
  endDateEventObj = [
    'dateInputEnd', 'dateChangeEnd'
  ]
  matChipObj = [
    'destroyed', 'removed', 'selectionChangeChip'
  ]
  matchipInputObj = [
    'matChipInputTokenEnd'
  ]
  expansionObj = ['afterCollapse', 'afterExpand', 'closedE', 'destroyed', 'openedE'
  ];
  stepperObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'selectionChange', 'animationDone'
  ];
  stepObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'selectionChange', 'animationDone', 'interacted'
  ];
  globalObj = ['customName', 'customLabel', 'forForm', 'accessKey', 'dirname', 'lang', 'translate']

  eventsMarkupMapping = {
    onClick: '(click)',
    onDbClick: '(dbclick)',
    onMouseDown: '(mousedown)',
    onMouseUp: '(mouseup)',
    onMouseOver: '(mouseover)',
    onMouseOut: '(mouseout)',
    onMouseMove: '(mousemove)',
    onKeyDown: '(keydown)',
    onKeyDownMatFormField: '(keydown)',
    onKeyUp: '(keyup)',
    onChange: '(selectionchange)',
    onInputChange: '(change)',
    onCheckboxChange: '(change)',
    onKeyPress: '(keypress)',
    onMouseWheel: '(mousewheel)',
    onIndeterminateChange: '(indeterminatechange)',
    toggleChange: '(togglechange)',
    onBlur: '(blur)',
    onFocus: '(focus)',
    onInput: '(input)',
    onCopy: '(copy)',
    onCut: '(cut)',
    onPaste: '(paste)',
    onDrag: '(drag)',
    compareWith: '(compareWith)',
    onDragEnd: '(dragend)',
    onDragEnter: '(dragenter)',
    onDragLeave: '(dragleave)',
    onDragOver: '(dragover)',
    onDragStart: '(dragstart)',
    onDragDrop: '(drop)',
    onScroll: '(scroll)',
    oncontextmenu: '(contextmenu)',
    oninvalid: '(invalid)',
    onSearch: '(search)',
    onSelect: '(select)',
    dateChange: '(dateChange)',
    dateInputInput: '(dateInput)',
    dateInput: '(dateInput)',
    dateChangeInput: '(dateChange)',
    dateChangeStart: '(dateChange)',
    dateChangeEnd: '(dateChange)',
    dateInputStart: '(dateInput)',
    dateInputEnd: '(dateInput)',
    viewChanged: '(viewChanged)',
    openedStream: '(openedStream)',
    closedStream: '(closedStream)',
    monthSelected: "(monthSelected)",
    yearSelected: "(yearSelected)",
    viewChangedDateRangePicker: '(viewChanged)',
    openedStreamDateRangePicker: '(openedStream)',
    closedStreamDateRangePicker: '(closedStream)',
    monthSelectedDateRangePicker: "(monthSelected)",
    yearSelectedDateRangePicker: "(yearSelected)",
    destroyed: "(destroyed)",
    removed: "(removed)",
    selectionChange: "(selectionChange)",
    selectionChangeChip: "(selectionChange)",
    matChipInputTokenEnd: '(matChipInputTokenEnd)',
    afterCollapse: "(afterCollapse)",
    afterExpand: "(afterExpand)",
    closed: "(closed)",
    closedE: "(closed)",
    opened: "(opened)",
    openedE: '(opened)',
    openedEx: '(opened)',
    changeRadio: '(change)',
    changeRadioG: '(change)',
    animationDone: "(animationDone)",
    interacted: "(interacted)",
    onSubmit: "(ngSubmit)",
    contentChanged: "(contentChanged)",
    backdropClick: "(backdropClick)",
    closedStartLeft: "(closedStart)",
    openedStartLeft: "(openedStart)",
    onPositionChangedLeft: "(onPositionChanged)",
    openedChangeLeft: "(openedChange)",
    openedChange: '(openedChange)',
    optionActivated: '(optionActivated)',
    changeR: '(change)',
    optionSelected: '(optionSelected)',
    optionSelectedChip: '(optionSelected)',
    closedStartRight: "(closedStart)",
    openedStartRight: "(openedStart)",
    onPositionChangedRight: "(onPositionChanged)",
    openedChangeRight: "(openedChange)",
    page: "(page)",
    changeC: "(change)",
    changeT: "(change)",
    changeChip: "(change)",
    focusChange: "(focusChange)",
    selectedIndexChange: "(selectedIndexChange)",
    selectedTabChange: "(selectedTabChange)",
    indexFocused: "(indexFocused)",
    selectFocusedIndex: "(selectFocusedIndex)",
  }

  constructor(
  ) { }

  getParamValues(field) {
    return field.parameters?.join(',') || '';
  }

  generateEventString(field, subtype, tagName) {
    let str = '';
    if (subtype === '' || subtype === null) {
      let eventProp = [];
      field.properties.forEach(prop => {
        if (prop.type == 'events') {
          eventProp.push(prop);
        }
      })
      for (let i = 0; i < eventProp.length; i++) {
        if (tagName !== '') {
          let key = eventProp[i].name + tagName
          if (field[key] && eventProp[i].eventType) {
            if (key === eventProp[i].changeableKey) {
              if (this.eventObj.includes(eventProp[i].name)) {
                if (field[key] && this.eventsMarkupMapping[eventProp[i].name]) {
                  str += " " + (this.eventsMarkupMapping[eventProp[i].name] + '= "' + field[key].name) + `(${this.getParamValues(field[key])})"`;
                }
              }
            }
          }
          else if (eventProp[i].eventType === 'Anchor' && eventProp[i].value.name !== null) {
            if (eventProp[i].changeableKey && eventProp[i].value.name !== null) {
              if (this.eventObj.includes(eventProp[i].name)) {
                if (eventProp[i].value && this.eventsMarkupMapping[eventProp[i].name]) {
                  str += " " + (this.eventsMarkupMapping[eventProp[i].name] + '= "' + eventProp[i].value.name) + `(${this.getParamValues(eventProp[i].value)})"`;
                }
              }
            }
          }
        }
        else {
          let key = eventProp[i].name
          if (field[key]) {
            if (key === eventProp[i].changeableKey) {
              if (this.eventObj.includes(eventProp[i].name)) {
                if (field[key] && this.eventsMarkupMapping[eventProp[i].name]) {

                  str += " " + (this.eventsMarkupMapping[eventProp[i].name] + '= "' + field[key].name) + `(${this.getParamValues(field[key])})"`;
                }
              }
            }
          }
        }
      }
    }
    else {
      var objKeys = Object.keys(field)
      for (let i = 0; i < objKeys.length; i++) {
        if (subtype === "expansion") {
          if (this.expansionObj.includes(objKeys[i])) {

            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "datePicker") {
          if (this.pickerEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "dateRangePicker") {
          if (this.rangePickerEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "datePickerInput") {
          if (this.datePickerInputEventObj.includes(objKeys[i]) || this.eventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "matTable") {
          if (this.paginationEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "sideNavLeft") {
          if (this.leftSideNavObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "sideNavRight") {
          if (this.rightSideNavObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "chip") {
          if (this.matChipObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "chipInput") {
          if (this.matchipInputObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "stepper") {
          if (this.stepperObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "step") {
          if (this.stepObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "chipInput") {
          if (this.matchipInputObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "startDate") {
          if (this.startDateEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "endDate") {
          if (this.endDateEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "RadioGroup") {
          if (this.groupEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "RadioButton") {
          if (this.radioEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "TabGroup") {
          if (this.tabGroupEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "NavGroup") {
          if (this.navGroupEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "ChipAutocomplete") {
          if (this.chipAutoEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.eventsMarkupMapping[objKeys[i]]) {
              str += " " + (this.eventsMarkupMapping[objKeys[i]] + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
      }
    }
    return str.trim();
  }
}