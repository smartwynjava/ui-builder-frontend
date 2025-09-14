export class Tag {
    cssClassName: string;
    type: string;
    tagName: string;
  }
  
  export class WidgetTag {
    [key: string]: Tag
  }