export class Tag {
    cssClassName: string;
    type: string;
    tagName: string;
    isChild?: boolean;
}

export class WidgetTag {
    [key: string]: Tag
}