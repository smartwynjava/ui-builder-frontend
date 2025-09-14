import { ButtonWidget } from "./mat-button/button";
import { ButtonToggleWidget } from "./button-toggle/buttonToggle";
import { DatePickerWidget } from "./mat-datepicker/datepicker";
import { ImageWidget } from "./image/image";
import { MatIconsWidget } from "./mat-icon";

export class widgetBaseClass{
    public static getEventAttributes(allTags){
    let newEvents = [];
    let tags = Object.values(allTags).map((tag:any)=>{
        return tag.tagName;
    });
    tags.forEach(tag=>{
        newEvents=newEvents.concat(this.getEventAttributeTagName(tag));
    })
    return newEvents;
    }
    public static getFlexAttributes(allTags){
        let newFlexProps = [];
        let tags = Object.values(allTags).map((tag:any)=>{
            return tag.tagName;
        });
        tags.forEach(tag=>{
            let props=this.getFlexAttributesTags()
            for (let index = 0; index < props.length; index++) {
                props[index]=props[index]+tag;
                
            }
            newFlexProps=newFlexProps.concat(props);
        })
        return newFlexProps
    }
    public static getFlexAttributesTags(){
    let retAttr = [];
    let flexAttrs = ['fxFlex','fxFlexFill','fxFlexOrder','fxFlexOffset','fxFlexAlign'];
    let suffixList = ['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
    flexAttrs.forEach(fAtr=>{
        suffixList.forEach(sAtr=>{
        retAttr.push(fAtr+sAtr);
        })
    })
    return retAttr;
    }
    public static getFlexContainerAttributes(allTags){
        let newFlexProps = [];
        let tags = Object.values(allTags).map((tag:any)=>{
            return tag.tagName;
        });
        tags.forEach(tag=>{
            let props=this.getFlexContainerAttributesTags()
            for (let index = 0; index < props.length; index++) {
                props[index]=props[index]+tag;
                
            }
            newFlexProps=newFlexProps.concat(props);
        })
        return newFlexProps
    }
    public static getFlexContainerAttributesTags(){
    let retAttr = [];
    let flexAttrs = ['fxLayoutAlign','fxLayout','fxLayoutGap'];
    let suffixList = ['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
    flexAttrs.forEach(fAtr=>{
        suffixList.forEach(sAtr=>{
        retAttr.push(fAtr+sAtr);
        })
    })
    return retAttr;
    }
    public static getStyleAttributes(allTags){
    let newStyles = [];
    let tags = Object.values(allTags).map((tag:any)=>{
        return tag.tagName;
    });
    tags.forEach(tag=>{
        newStyles=newStyles.concat(this.getStyleAttributeTagName(tag));
    })
    return newStyles
    }
    public static getEventAttributeTagName(tagName: string){
    return [
        'onClick'+tagName,
        'onDbClick'+tagName,
        'onMouseDown'+tagName,
        'onMouseUp'+tagName,
        'onMouseOver'+tagName,
        'onMouseOut'+tagName,
        'onMouseMove'+tagName,
        'onKeyDown'+tagName,
        'onKeyDownMatFormField'+tagName,
        'onKeyUp'+tagName,
        'onChange'+tagName,
        'onInputChange'+tagName,
        'onCheckboxChange'+tagName,
        'onKeyPress'+tagName,
        'onMouseWheel'+tagName,
        'onIndeterminateChange'+tagName,
        'toggleChange'+tagName,
        'onBlur'+tagName,
        'onFocus'+tagName,
        'onInput'+tagName,
        'onCopy'+tagName,
        'onCut'+tagName,
        'onPaste'+tagName,
        'onDrag'+tagName,
        'compareWith'+tagName,
        'onDragEnd'+tagName,
        'onDragEnter'+tagName,
        'onDragLeave'+tagName,
        'onDragOver'+tagName,
        'onDragStart'+tagName,
        'onDragDrop'+tagName,
        'onScroll'+tagName,
        'oncontextmenu'+tagName,
        'oninvalid'+tagName,
        'menuOpened'+tagName,
        'menuClosed'+tagName,
        'onSearch'+tagName,
        'onSelect'+tagName,
        'dateChange'+tagName,
        'dateInputInput'+tagName,
        'dateInput'+tagName,
        'dateChangeInput'+tagName,
        'dateChangeStart'+tagName,
        'dateChangeEnd'+tagName,
        'dateInputStart'+tagName,
        'dateInputEnd'+tagName,
        'viewChanged'+tagName,
        'openedStream'+tagName,
        'closedStream'+tagName,
        'monthSelected'+tagName,
        'yearSelected'+tagName,
        'viewChangedDateRangePicker'+tagName,
        'openedStreamDateRangePicker'+tagName,
        'closedStreamDateRangePicker'+tagName,
        'monthSelectedDateRangePicker'+tagName,
        'yearSelectedDateRangePicker'+tagName,
        'destroyed'+tagName,
        'removed'+tagName,
        'selectionChange'+tagName,
        'selectionChangeChip'+tagName,
        'matChipInputTokenEnd'+tagName,
        'afterCollapse'+tagName,
        'afterExpand'+tagName,
        'closed'+tagName,
        'closedE'+tagName,
        'opened'+tagName,
        'openedE '+tagName,
        'openedEx '+tagName,
        'changeRadio'+tagName,
        'changeRadioG'+tagName,
        'animationDone'+tagName,
        'interacted'+tagName,
        'onSubmit'+tagName,
        'contentChanged'+tagName,
        'backdropClick'+tagName,
        'closedStartLeft'+tagName,
        'openedStartLeft'+tagName,
        'onPositionChangedLeft'+tagName,
        'openedChangeLeft'+tagName,
        'openedChange '+tagName,
        'optionActivated'+tagName,
        'changeR '+tagName,
        'optionSelected '+tagName,
        'optionSelectedChip '+tagName,
        'closedStartRight'+tagName,
        'openedStartRight'+tagName,
        'onPositionChangedRight'+tagName,
        'openedChangeRight'+tagName,
        'page'+tagName,
        'changeC'+tagName,
        'changeT'+tagName,
        'changeChip'+tagName,
        'focusChange'+tagName,
        'selectedIndexChange'+tagName,
        'selectedTabChange'+tagName,
        'indexFocused'+tagName,
        'selectFocusedIndex'+tagName
    ]
    }
    public static getStyleAttributeTagName(tagName: string) {
    return [
        'overflow'+tagName,
        'width'+tagName,
        'minWidth'+tagName,
        'maxWidth'+tagName,
        'marginLeft'+tagName,
        'marginTop'+tagName,
        'marginRight'+tagName,
        'marginBottom'+tagName,
        'margin'+tagName,
        'paddingLeft'+tagName,
        'paddingTop'+tagName,
        'paddingRight'+tagName,
        'paddingBottom'+tagName,
        'padding'+tagName,
        'display'+tagName,
        'cursor'+tagName,
        'border'+tagName,
        'borderRadius'+tagName,
        'borderColor'+tagName,
        'borderWidth'+tagName,
        'borderStyle'+tagName,
        'background'+tagName,
        'backgroundcolor'+tagName,
        'backgroundimage'+tagName,
        'backgroundsize'+tagName,
        'backgroundrepeat'+tagName,
        'backgroundattachment'+tagName,
        'backgroundposition'+tagName,
        'height'+tagName,
        'minHeight'+tagName,
        'maxHeight'+tagName,
        'fontStyle'+tagName,
        'fontSize'+tagName,
        'fontColor'+tagName,
        'textAlign'+tagName,
        'fontFamily'+tagName,
        'fontWeight'+tagName
    ]
    }
    public static getWidgetProps(widget,tag){
        let componentMapper={
            'datePicker':DatePickerWidget,
            'icon':MatIconsWidget,
            'button':ButtonWidget,
            'img':ImageWidget,
            'buttonToggle':ButtonToggleWidget,
        }
        let props = [...componentMapper[widget].getRenderingProps()];
        for (let index = 0; index < props.length; index++) {
            props[index]=props[index]+tag;
        }
        return [...props];
    }
}