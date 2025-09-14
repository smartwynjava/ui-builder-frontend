import { FileDetector } from 'protractor'

export interface Validator {
  name: string;
  validator: any;
  message: string;
}
export interface SubPalette {
  default?: any;
  lighter?: any;
  darker?: any;
  text?: any;
  defaultColorContrast?: any;
  lighterColorContrast?: any;
  darkerColorContrast?: any;
  locked?: boolean
}

export interface Palette {
  primary?: SubPalette;
  accent?: SubPalette;
  warn?: SubPalette;
  lightThemeBg?: SubPalette;
  lightThemeFg?: SubPalette;
  darkText?: string;
  darkBackground?: string;
  lightText?: string;
  lightBackground?: string;
}
export interface Theme {
  clientId?: number,
  id?: number,
  name?: string;
  palette?: Palette;
  fonts?: any;
  icons?: IconSelection;
  lightness?: boolean;
  elevation? : string;
  version?:any;
}
export type RGBA = tinycolor.ColorFormats.RGBA;
export interface MaterialPalette {
  [key: string]: {
    key: string,
    hex: string,
    isLight: boolean
  };
}
export type IconSelection = 'Filled' | 'Outlined' | 'Rounded' | 'TwoTone' | 'Sharp';
export interface FontSelection {
  target: string;
  family: string;
  variant: 'light' | 'regular' | 'medium';
  size: number;
  lineHeight?: number;
  capitalized: boolean;
  spacing: number;
}

export interface AllFontSelection {
  [key: string]: FontSelection;
}

export const DEFAULT_FONTS: { [key: string]: FontSelection } = {
  'display-4': {
    target: 'display-4',
    family: 'Roboto',
    variant: 'light',
    size: 112,
    lineHeight: 1,
    spacing: -1.5,
    capitalized: false
  },
  'display-3': {
    target: 'display-3',
    family: 'Roboto',
    variant: 'regular',
    size: 56,
    lineHeight: 1,
    spacing: -.5,
    capitalized: false
  },
  'display-2': {
    target: 'display-2',
    family: 'Roboto',
    variant: 'regular',
    size: 45,
    lineHeight: 1.066,
    spacing: 0,
    capitalized: false
  },
  'display-1': {
    target: 'display-1',
    family: 'Roboto',
    variant: 'regular',
    size: 34,
    lineHeight: 1.176,
    spacing: .25,
    capitalized: false
  },
  headline: {
    target: 'headline',
    family: 'Roboto',
    variant: 'regular',
    size: 24,
    lineHeight: 1.333,
    spacing: 0,
    capitalized: false
  },
  title: {
    target: 'title',
    family: 'Roboto',
    variant: 'medium',
    size: 20,
    lineHeight: 1.6,
    spacing: 0.15,
    capitalized: false
  },
  'subheading-2': {
    target: 'subheading-2',
    family: 'Roboto',
    variant: 'regular',
    size: 16,
    lineHeight: 1.75,
    spacing: 0.15,
    capitalized: false
  },
  'subheading-1': {
    target: 'subheading-1',
    family: 'Roboto',
    variant: 'medium',
    size: 15,
    lineHeight: 1.6,
    spacing: .1,
    capitalized: false
  },
  'body-2': {
    target: 'body-2',
    family: 'Roboto',
    variant: 'medium',
    size: 14,
    lineHeight: 1.714,
    spacing: .25,
    capitalized: false
  },
  'body-1': {
    target: 'body-1',
    family: 'Roboto',
    variant: 'regular',
    size: 14,
    lineHeight: 1.428,
    spacing: .25,
    capitalized: false
  },
  button: {
    target: 'button',
    family: 'Roboto',
    variant: 'medium',
    size: 14,
    lineHeight: 1,
    spacing: 1.25,
    capitalized: true
  },
  caption: {
    target: 'caption',
    family: 'Roboto',
    variant: 'regular',
    size: 12,
    lineHeight: 1.666,
    spacing: .4,
    capitalized: false
  },
  input: {
    target: 'input',
    family: 'Roboto',
    variant: 'regular',
    size: 14,
    lineHeight: 1.125,
    spacing: 1.25,
    capitalized: true
  }
};
export type FieldScopeVariable = { [key: string]: any };
export type WidgetProperty = { [key: string]: any };
export type TableTemplateRef = "cellTemplateRef" | "headerTemplateRef" | "toolbarTemplateRef" | "inlineEditingTemplateRef" | "expansionTemplateRef" | "cellEditingTemplateRef";
export type ComponentToChange = "table" | "column"

export type TableIdentifiers = {
  parentId: string | number,
  templateRef: TableTemplateRef,
  componentToChange: ComponentToChange,
  columnName?: string,
}

export type ViewType = "page" | "dialog" | "bottomSheet" | "snackbar";

export type ComponentData = {
  createdAt?: Date,
  id?: number,
  modifiedAt?: Date,
  pageName?: string,
  pid?: number,
  projectId?: number,
  projectName?: string,
  viewType?: ViewType
}

export type SnackbarDefaultComponentProperties = {
  snackbarMessage?: string;
  snackbarAction?: string;
  viewType?:ViewType;
}

export type ComponentConfig = {
  component?: ComponentData & SnackbarDefaultComponentProperties;
  config?: FieldConfig[];
  functionName?: string;
  existingFunction?: boolean;
  pageId?: number
}

export interface Viewport {
  name: string;
  height: string;
  width: string;
  isDefault: boolean;
  id: number;
}



export interface FieldConfig{
[x: string]: any;
  functionAttached?: string;  
  dense?: any;
  css?: any;
  generateFormControl?: boolean;
  bindedFormControl?: string;
  scopeVariables?: FieldScopeVariable;
  tableIdentifiers?: TableIdentifiers;
  withoutPanel?:boolean;
  listItemIcon?: any;
  listItemImage?: any;
  postIcon?: any;
  iconIconPrefix?: any;
  advancedMatListItem?: any;
  accesskeyMatListItem?: any;
  titleMatListItem?: any;
  disabledMatListItem?: any;
  langMatListItem?: any;
  tabindexMatListItem?: any;
  dirMatListItem?: any;
  dirnameMatListItem?: any;
  forFormMatListItem?: any;
  classMatListItem?: any;
  styleMatListItem?: any;
  idMatListItem?: any;
  positionMatSelectionList?: any;
  disabledMatSelectionList?: any;
  disablerippleMatSelectionList?: any;
  denseMatSelectionList?: any;
  accesskeyMatSelectionList?: any;
  titleMatSelectionList?: any;
  langMatSelectionList?: any;
  tabindexMatSelectionList?: any;
  dirMatSelectionList?: any;
  dirnameMatSelectionList?: any;
  forFormMatSelectionList?: any;
  classMatSelectionList?: any;
  styleMatSelectionList?: any;
  advancedMatSelectionListOption?: any;
  disabledMatSelectionListOption?: any;
  checkboxPosition?: any;
  valueMatSelectionListOption?: any;
  positionMatSelectionListOption?: any;
  disablerippleMatSelectionListOption?: any;
  accesskeyMatSelectionListOption?: any;
  titleMatSelectionListOption?: any;
  langMatSelectionListOption?: any;
  tabindexMatSelectionListOption?: any;
  dirMatSelectionListOption?: any;
  dirnameMatSelectionListOption?: any;
  forFormMatSelectionListOption?: any;
  classMatSelectionListOption?: any;
  styleMatSelectionListOption?: any;
  idMatSelectionListOption?: any;
  positionMatNavList?: any;
  disabledMatNavList?: any;
  disablerippleMatNavList?: any;
  denseMatNavList?: any;
  accesskeyMatNavList?: any;
  titleMatNavList?: any;
  langMatNavList?: any;
  tabindexMatNavList?: any;
  styleMatFormField?:any;
  styleMatHint?:any;
  styleInput?:any;
  styleChipInput?:any;
  styleChip?:any;
  styleChipAutocomplete?:any;
  styleLabel?:any;
  styleSpanPrefix?:any;
  styleSpanSuffix?:any;
  styleIconPrefix?:any;
  styleIconSuffix?:any;
  styleError?:any;
  styleTitle?:any;
  styleSubTitle?:any;
  styleGroupImage?:any;
  styleSideNav?:any;
  styleSideNavLeft?:any;
  styleSideNavRight?:any;
  styleSideNavContent?:any;
  styleDrawer?:any;
  styleDrawerLeft?:any;
  styleDrawerRight?:any;
  styleDrawerContent?:any;
  styleOptions?:any;
  styleOptGroup?:any;
  styleSpan?:any;
  stylePanelTitle? : any;
  stylePanelDescription?: any;
  styleDescription?: any;
  styleIcon?: any;
  styleChipIcon?: any;
  styleBtnIcon?: any;
  styleRadioGroup?: any;
  styleToggle?: any;
  styleTrigger?: any;
  stylePanelActions?:any;
  stylePanelContent?:any;
  stylePanelHeader?:any;
  styleButtonActions?: any;
  styleButtonCancel?: any;
  styleInputStart?: any;
  styleInputEnd?: any;
  styleButtonApply?:any;
  styleRangePicker?:any;
  styleRangeInput?:any;
  styleMatCell?:any;
  styleMatHeaderCell?:any;
  styleMatFooterCell?:any;
  styleMatColumnDef?:any;
  styleMatHeaderRow?:any;
  styleMatFooterRow?:any;
  styleMatRow?:any;
  styleMatNoDataRow?:any;
  styleFilter?:any;
  styleMatPaginator?:any;
  styleCardImage?:any;
  styleTabNav?:any;
  styleAnchor?:any;
  styleTab?:any;
  //styles

  //classes
  classOptions? :any;
  classOptGroup? :any;
  classSpan?:any;
  classMatFormField?:any;
  classMatHint?:any;
  classInput?:any;
  classChipInput?:any;
  classChip?:any;
  classChipAutocomplete?:any;
  classLabel?:any;
  classSpanPrefix?:any;
  classSpanSuffix?:any;
  classIconPrefix?:any;
  classIconSuffix?:any;
  classError?:any;
  classTitle?:any;
  classSubTitle?:any;
  classPanelTitle? : any;
  classPanelDescription?: any;
  classGroupImage?:any;
  classSideNav?:any;
  classSideNavLeft?:any;
  classSideNavRight?:any;
  classSideNavContent?:any;
  classDrawer?:any;
  classDrawerLeft?:any;
  classDrawerRight?:any;
  classDrawerContent?:any;
  classDescription?: any;
  classIcon?: any;
  classChipIcon?: any;
  classBtnIcon?: any;
  classRadioGroup?: any;
  classToggle?: any;
  classTrigger?: any;
  classPanelActions?:any;
  classPanelHeader?:any;
  classPanelContent?:any;
  classButtonActions?: any;
  classButtonCancel?: any;
  classInputStart?: any;
  classInputEnd?: any;
  classMatCell?:any;
  classMatHeaderCell?:any;
  classMatFooterCell?:any;
  classMatColumnDef?:any;
  classMatHeaderRow?:any;
  classMatFooterRow?:any;
  classMatRow?:any;
  classMatNoDataRow?:any;
  classFilter?:any;
  classMatPaginator?:any;
  classButtonApply?:any;
  classRangePicker?:any;
  classRangeInput?:any;
  classCardImage?:any;
  classTabNav?:any;
  classAnchor?:any;
  classTab?:any;
  //classes

  //cssPropsStart
  margin?:number;
  marginTop?:number;
  marginBottom?:number;
  marginLeft?:number;
  marginRight?:number;
  padding?:number;
  paddingTop?:number;
  paddingBottom?:number;
  paddingLeft?:number;
  paddingRight?:number;
  class?:string;
  overflow?:any;
  cursor?:any;
  display?:any;
  style?:any;
  fontSize?:any;
  fontFamily?:any;
  fontColor?:any;
  fontStyle?: any;
  textAlign?:any;
  background?:any;
  backgroundcolor?:any;
  backgroundimage?:any;
  backgroundrepeat?:any;
  backgroundattachment?:any;
  backgroundposition?:any;
  backgroundsize?:any;
  border?:any;
  borderWidth?:any;
  borderStyle?:any;
  borderColor?:any;
  borderRadius?: any;
  borderBottom?:any;
  borderTop?:any;
  borderRight?:any;
  borderLeft?:any;
  clear?:any;
  float?:any;
  objectFit?:any;
  height?:any;
  width?:any;
  minWidth?:any;
  minHeight?:any;
  maxHeight?:any;
  maxWidth?:any;
  //cssPropsEnd
  //headerCss
  marginHeader?:number;
  marginTopHeader?:number;
  marginBottomHeader?:number;
  marginLeftHeader?:number;
  marginRightHeader?:number;
  paddingHeader?:number;
  paddingTopHeader?:number;
  paddingBottomHeader?:number;
  paddingLeftHeader?:number;
  paddingRightHeader?:number;
  classHeader?:string;
  overflowHeader?:any;
  cursorHeader?:any;
  displayHeader?:any;
  styleHeader?:any;
  fontSizeHeader?:any;
  fontFamilyHeader?:any;
  fontColorHeader?:any;
  fontStyleHeader?: any;
  textAlignHeader?:any;
  backgroundHeader?:any;
  backgroundcolorHeader?:any;
  backgroundimageHeader?:any;
  backgroundrepeatHeader?:any;
  backgroundattachmentHeader?:any;
  backgroundpositionHeader?:any;
  backgroundsizeHeader?:any;
  borderHeader?:any;
  borderWidthHeader?:any;
  borderStyleHeader?:any;
  borderColorHeader?:any;
  borderRadiusHeader?: any;
  heightHeader?:any;
  widthHeader?:any;
  minWidthHeader?:any;
  minHeightHeader?:any;
  maxHeightHeader?:any;
  maxWidthHeader?:any;
  //headerCssEnd
  
  //GRoupCss
  marginGroup?:number;
  marginTopGroup?:number;
  marginBottomGroup?:number;
  marginLeftGroup?:number;
  marginRightGroup?:number;
  paddingGroup?:number;
  paddingTopGroup?:number;
  paddingBottomGroup?:number;
  paddingLeftGroup?:number;
  paddingRightGroup?:number;
  classGroup?:string;
  overflowGroup?:any;
  cursorGroup?:any;
  displayGroup?:any;
  styleGroup?:any;
  fontSizeGroup?:any;
  fontFamilyGroup?:any;
  fontColorGroup?:any;
  fontStyleGroup?: any;
  textAlignGroup?:any;
  backgroundGroup?:any;
  backgroundcolorGroup?:any;
  backgroundimageGroup?:any;
  backgroundrepeatGroup?:any;
  backgroundattachmentGroup?:any;
  backgroundpositionGroup?:any;
  backgroundsizeGroup?:any;
  borderGroup?:any;
  borderWidthGroup?:any;
  borderStyleGroup?:any;
  borderColorGroup?:any;
  borderRadiusGroup?: any;
  heightGroup?:any;
  widthGroup?:any;
  minWidthGroup?:any;
  minHeightGroup?:any;
  maxHeightGroup?:any;
  maxWidthGroup?:any;
  //GroupEnd

  //FooterCss
  marginFooter?:number;
  marginTopFooter?:number;
  marginBottomFooter?:number;
  marginLeftFooter?:number;
  marginRightFooter?:number;
  paddingFooter?:number;
  paddingTopFooter?:number;
  paddingBottomFooter?:number;
  paddingLeftFooter?:number;
  paddingRightFooter?:number;
  classFooter?:string;
  overflowFooter?:any;
  cursorFooter?:any;
  displayFooter?:any;
  styleFooter?:any;
  fontSizeFooter?:any;
  fontFamilyFooter?:any;
  fontColorFooter?:any;
  fontStyleFooter?: any;
  textAlignFooter?:any;
  backgroundFooter?:any;
  backgroundcolorFooter?:any;
  backgroundimageFooter?:any;
  backgroundrepeatFooter?:any;
  backgroundattachmentFooter?:any;
  backgroundpositionFooter?:any;
  backgroundsizeFooter?:any;
  borderFooter?:any;
  borderWidthFooter?:any;
  borderStyleFooter?:any;
  borderColorFooter?:any;
  borderRadiusFooter?: any;
  heightFooter?:any;
  widthFooter?:any;
  minWidthFooter?:any;
  minHeightFooter?:any;
  maxHeightFooter?:any;
  maxWidthFooter?:any;
  //FooterEnd

  //ActionCss
  marginAction?:number;
  marginTopAction?:number;
  marginBottomAction?:number;
  marginLeftAction?:number;
  marginRightAction?:number;
  paddingAction?:number;
  paddingTopAction?:number;
  paddingBottomAction?:number;
  paddingLeftAction?:number;
  paddingRightAction?:number;
  classAction?:string;
  overflowAction?:any;
  cursorAction?:any;
  displayAction?:any;
  styleAction?:any;
  fontSizeAction?:any;
  fontFamilyAction?:any;
  fontColorAction?:any;
  fontStyleAction?: any;
  textAlignAction?:any;
  backgroundAction?:any;
  backgroundcolorAction?:any;
  backgroundimageAction?:any;
  backgroundrepeatAction?:any;
  backgroundattachmentAction?:any;
  backgroundpositionAction?:any;
  backgroundsizeAction?:any;
  borderAction?:any;
  borderWidthAction?:any;
  borderStyleAction?:any;
  borderColorAction?:any;
  borderRadiusAction?: any;
  heightAction?:any;
  widthAction?:any;
  minWidthAction?:any;
  minHeightAction?:any;
  maxHeightAction?:any;
  maxWidthAction?:any;
  //ActionEnd

  //ContentCss
  marginContent?:number;
  marginTopContent?:number;
  marginBottomContent?:number;
  marginLeftContent?:number;
  marginRightContent?:number;
  paddingContent?:number;
  paddingTopContent?:number;
  paddingBottomContent?:number;
  paddingLeftContent?:number;
  paddingRightContent?:number;
  classContent?:string;
  overflowContent?:any;
  cursorContent?:any;
  displayContent?:any;
  styleContent?:any;
  fontSizeContent?:any;
  fontFamilyContent?:any;
  fontColorContent?:any;
  fontStyleContent?: any;
  textAlignContent?:any;
  backgroundContent?:any;
  backgroundcolorContent?:any;
  backgroundimageContent?:any;
  backgroundrepeatContent?:any;
  backgroundattachmentContent?:any;
  backgroundpositionContent?:any;
  backgroundsizeContent?:any;
  borderContent?:any;
  borderWidthContent?:any;
  borderStyleContent?:any;
  borderColorContent?:any;
  borderRadiusContent?: any;
  heightContent?:any;
  widthContent?:any;
  minWidthContent?:any;
  minHeightContent?:any;
  maxHeightContent?:any;
  maxWidthContent?:any;
  //ContentEnd

  //ImageCss
  marginImage?:number;
  marginTopImage?:number;
  marginBottomImage?:number;
  marginLeftImage?:number;
  marginRightImage?:number;
  paddingImage?:number;
  paddingTopImage?:number;
  paddingBottomImage?:number;
  paddingLeftImage?:number;
  paddingRightImage?:number;
  classImage?:string;
  overflowImage?:any;
  cursorImage?:any;
  displayImage?:any;
  styleImage?:any;
  fontSizeImage?:any;
  fontFamilyImage?:any;
  fontColorImage?:any;
  fontStyleImage?: any;
  textAlignImage?:any;
  backgroundImage?:any;
  backgroundcolorImage?:any;
  backgroundimageImage?:any;
  backgroundrepeatImage?:any;
  backgroundattachmentImage?:any;
  backgroundpositionImage?:any;
  backgroundsizeImage?:any;
  borderImage?:any;
  borderWidthImage?:any;
  borderStyleImage?:any;
  borderColorImage?:any;
  borderRadiusImage?: any;
  heightImage?:any;
  widthImage?:any;
  minWidthImage?:any;
  minHeightImage?:any;
  maxHeightImage?:any;
  maxWidthImage?:any;
  //ImageCssEnd
  controls?:any;
  parentId?:any;
  columnIndex?:any;
  //AVatarCss
  marginAvatar?:number;
  marginTopAvatar?:number;
  marginBottomAvatar?:number;
  marginLeftAvatar?:number;
  marginRightAvatar?:number;
  paddingAvatar?:number;
  paddingTopAvatar?:number;
  paddingBottomAvatar?:number;
  paddingLeftAvatar?:number;
  paddingRightAvatar?:number;
  classAvatar?:string;
  overflowAvatar?:any;
  cursorAvatar?:any;
  displayAvatar?:any;
  styleAvatar?:any;
  fontSizeAvatar?:any;
  fontFamilyAvatar?:any;
  fontColorAvatar?:any;
  fontStyleAvatar?: any;
  textAlignAvatar?:any;
  backgroundAvatar?:any;
  backgroundcolorAvatar?:any;
  backgroundAvatarAvatar?:any;
  backgroundrepeatAvatar?:any;
  backgroundattachmentAvatar?:any;
  backgroundpositionAvatar?:any;
  backgroundsizeAvatar?:any;
  borderAvatar?:any;
  borderWidthAvatar?:any;
  borderStyleAvatar?:any;
  borderColorAvatar?:any;
  borderRadiusAvatar?: any;
  heightAvatar?:any;
  widthAvatar?:any;
  minWidthAvatar?:any;
  minHeightAvatar?:any;
  maxHeightAvatar?:any;
  maxWidthAvatar?:any;
  //avatarcssEnd
  propType?:any;
  svgToggle?:string;
  id: string;
  changeableKey?:any;
  params?: any;
  toolTip?:string;
  diameter?:string;
  strokeWidth?:string;
  insideStep?:boolean;
  label?: string;
  expanded?:boolean;
  lazyRendering?:boolean;
  inline?:boolean;
  fontSet?:string;
  fontIcon?:string;
  iconFont?:string;
  iconType?:any;
  svgIcon?:string;
  errorStateMatcher?:string;
  compareWith?:string;
  sortComparator?:string;
  matOptGroup?:[];
  optGroupLabel?:string;
  optGroupDisable?:string;
  name: string;
  prefixOrSuffix?: any;
  inputType?: string;
  options?: any;
  ngIF?:any;
  textLabel?:any;
  disableRipple?:any;
  classList?: string;
  displayWith?: string;
  panelWidth?: string;
  autocompleteDisabled?:boolean;
  autocompleteInput?: any;
  connectedTo?: any;
  position?:  any;
  activeOption?: any;
  optionSelections?: any;
  panelClosingActions?: any;
  panelOpen?: any;
  readonly?: boolean;
  mainColumns?:any;
  displayedColumns?:any;
  headers?:any;
  collections?: any;
  props?:any;
  type: string;
  value?: any;
  validations?: Validator[];
  sideBarToolData?: any;
  labelAction?:any;
  lang?:any;
  toggleColor?:any;
  valueChip?:any;
  matSelectTrigger?:any;
  disableOptionCentering?:any;
  typeaheadDebounceInterval?:any;
  checked?:boolean;
  indeterminate?:any;
  labelPosition?:any;
  align?:any;
  dateValue?:any;
  disabledPicker?:any;
  translate?:any;
  panelClass?:any;
  fixedLayout?:any;
  matHeaderRowDefSticky?:any;
  matFooterRowDefSticky?:any;
  columnArrayHeader?:any;
  columnArrayFooter?:any;
  columnArray?:any;
  headerRow?:any;
  bindKeyHeader?:any;
  dataSource?:any;
  addFiltering?:any;
  addPagination?:any;
  pageLength?:any;
  pageSize?:any;
  pageIndex?:any;
  pageDisabled?:any;
  hidePageSize?:any;
  showFirstLastButtons?:any;
  pageSizeOptions?:any;
  paginatorAriaLabel?:any;  
  footers?:any;
  directiveAction?:any;
  xPosition?:any;
  yPosition?:any;
  selectedValueKey?:any;
  disabledOption?:any;
  mainHeaders?:any;
  mainFootersRow?:any;
  matNoDataRowMessage?:any;
  mainHeadersRow?:any;
  stickyEndHeaderCol?:any;
  stickyEndFooterCol?:any;
  mainHeadersFooters?:any;
  stickyFooterCol?:any;
  stickyHeaderCol?:any;
  matRipple?:any;
  mainFooters?:any;
  properties?: any;
  inputs?:any;
  outputs?: any;
  list?:any;
  customIdOptions?:any;
  arrayName?: any;
  data?:any;
  cssString?:any;
  dataAttr?:any;
  dataValue?:any;
  placeholder?: any;
  SideNavcontainereditable?:any;
  cdkAutosizeMinRows?: any;
  cdkAutosizeMaxRows?: any;
  color?: any;
  haveArguments?: boolean;
  argumentName?: any;
  func?: any;
  column?: number;
  rows?: number;
  rowHeight?: number;
  columns?: any;
  filter?: any;
  pagination?: any;
  sorting?: any;
  from: any;
  datePickerColor?:string;
  startAt?:Date;
  startView?:string;
  dateClass?:string;
  calendarClass?:string;
  opened?:boolean;
  touchUi?:boolean;
  calendarHeaderComponent?:string;
  iconPosition?:string;
  disabledToggle?:boolean;
  ariaLabel?:string;
  ariaHidden?:string;
  ariaLabelledBy?:string;
  ariaDescribedby?:string;
  role?: string,
  ariaControls?:string;
  forLabel?:string,
  iconToggle?:string;
  restoreFocus?:boolean;
  linkVariable?: Boolean,
  checkboxColor?: string;
  labelCancel?:string;
  directiveCancel?:string;
  colorCancel?:string;
  lineHeight?: any;
  headerRowColor?: any;
  rowColor?: any;
  headerFontColor?: any;
  pickerOrRange?:any;
  comparisonEnd?:any;
  comparisonStart?:any;
  separator?:any;
  rowFontColor?: any;
  slidecolor?: any;
  paginationRowBgColor?: any;
  headerFontSize?: any;
  rowFontSize?: any;
  bindKey?: any;
  valueStart?:any;
  valueEnd?:any;
  placeholderStart?:any;
  placeholderEnd?:any;
  disabledStart?:any;
  disabledEnd?:any;
  optionDisplayKey?:any;
  formField?: any;
  dir?: any;
  validation?: any;
  requiredEnd?:any;
  requiredStart?:any;
  requiredMessageEnd?:any;
  requiredMessageStart?:any;
  btnDirective?: any;
  multiple?: any;
  chipLabel?:any;
  chipColor?:any;
  matChipListStacked?:boolean;
  chiplistOptions?:any;
  selected?:any;
  structure?:any;
  autocomplete?: Boolean;
  autofocus?: Boolean;
  selectable?: Boolean;
  selectableChip?: Boolean;
  optionSelectedChip?:any;
  removable?:Boolean;
  hidden?: Boolean;
  separatorKeysCodes?:any;
  disabledInput?:Boolean;
  addOnBlur?:Boolean;
  chipList?:Boolean;
  special1?:Boolean;
  special2?: Boolean;
  matLine?: Boolean;
  matSubheader?: Boolean;
  matListIcon?: Boolean;
  matListAvatar?: Boolean;
  insideList?: Boolean;
  ngIf?:{
    variable?: {
      variableType: string;
      variableData?: any;
      apiUrl?: any;
      requestType?: any;
      variableName?: string;
      serviceName?: string;
      methodName?: string;
      parameter?: any;
    };

  },
  columnDefs?:any;
  disabled?: Boolean;
  draggable?: Boolean;
  customLabel?: any;
  customName?: any;
  icon?:any;
  customNameStart?: any;
  customNameEnd?: any;
  customId?: any;
  styleMatList?: any;
  styleMatNavListItem?: any;
  positionMatActionList?: any;
  disabledMatActionList?: any;
  disablerippleMatActionList?: any;
  denseMatActionList?: any;
  accesskeyMatActionList?: any;
  titleMatActionList?: any;
  langMatActionList?: any;
  tabindexMatActionList?: any;
  dirMatActionList?: any;
  dirnameMatActionList?: any;
  forFormMatActionList?: any;
  classMatActionList?: any;
  styleMatActionList?: any;
  idMatActionList?: any;
  advancedMatActionListItem?: any;
  disabledMatActionListItem?: any;
  accesskeyMatActionListItem?: any;
  disablerippleMatActionListItem?: any;
  titleMatActionListItem?: any;
  langMatActionListItem?: any;
  tabindexMatActionListItem?: any;
  dirMatActionListItem?: any;
  dirnameMatActionListItem?: any;
  forFormMatActionListItem?: any;
  classMatActionListItem?: any;
  styleMatActionListItem?: any;
  idMatActionListItem?: any;
  idMatNavList?: any;
  advancedMatNavListItem?: any;
  idMatNavListItem?: any;
  dirMatNavList?: any;
  dirnameMatNavList?: any;
  styleMatNavList?: any;
  forFormMatNavList?: any;
  classMatNavList?: any;
  classMatNavListItem?: any;
  forFormMatNavListItem?: any;
  disabledMatNavListItem?: any;
  disablerippleMatNavListItem?: any;
  accesskeyMatNavListItem?: any;
  dirnameMatNavListItem?: any;
  langMatNavListItem?: any;
  titleMatNavListItem?: any;
  dirMatNavListItem?: any;
  tabindexMatNavListItem?: any;
  addSideNavcontainer?:boolean;
  addFooter?:boolean;
  addActions?:boolean;
  addHeader?:boolean;
  addTitleGroup?:boolean;
  addContent?:boolean;
  title?: string;
  showHint?: any;
  hintMessage?: any;
  appearance?: any;
  requireMarker?: any;
  required?: any;
  requiredMessage?:any;
  dirname?:any;
  minLengthMessage?:any;
  maxLengthMessage?:any;
  colorAction?:any;
  patternMessage?:any;
  matDatepicker?:any;
  floatLabel?: any;
  cssClassFriendlyName?:any;
  showSuffix?: any;
  suffixMessage?: any;
  showPrefix?: any;
  prefixMessage?: any;
  styleMatButtonToggleGroup?:any;
  styleMatButtonToggle?: any;
  styleMatToolbar?: any;
  styleMatToolbarRow?: any;
  step?: any;
  hintLabel?: any;
  togglePosition?:any;
  hideToggle?:any;
  displayMode?:any;
  selectedIndex?:any;
  linear?:any;
  orientation?:any;
  multi?:any;
  matFormFieldColor?: any;
  objectType?:any;
  max?: any;
  min?: any;
  allOptions?:any;
  displayKeyO?:any;
  filterFunc?:any;
  editable?:boolean;
  optional?:boolean
  valueKeyO?:any;
  filteredOptions?:any;
  hasError?:any;
  ariaLabelledby?:any;
  errorMessage?:any;
  displayKeyF?:any;
  animationDuration?:any;
  backgroundColor?:any;
  contentTabIndex?:any;
  disablePagination?:any;
  dynamicHeight?:any;
  headerPosition?:any;
  preserveContent?:any;
  defaultColor?:any;
  animationDone?:any;
  focusChange?:any;
  selectedIndexChange?:any;
  selectedTabChange?:any;
  matAlignTabs?:any;
  matStretchTabs?:any;
  tabOrNav?:any;
  routerLink?:any;
  routerLinkActive?:any;
  childType?:any;
  indexFocused?:any;
  selectFocusedIndex?:any;

  fxFlexFillXs?:any;
  fxFlexFillSm?:any;
  fxFlexFillMd?:any;
  fxFlexFillLg?:any;
  fxFlexFillXl?:any;
  fxFlexFillLtSm?:any;
  fxFlexFillLtMd?:any;
  fxFlexFillLtLg?:any;
  fxFlexFillLtXl?:any;
  fxFlexFillGtXs?:any;
  fxFlexFillGtSm?:any;
  fxFlexFillGtMd?:any;
  fxFlexFillGtLg?:any;

  fxFlexXs?:any;
  fxFlexSm?:any;
  fxFlexMd?:any;
  fxFlexLg?:any;
  fxFlexXl?:any;
  fxFlexLtSm?:any;
  fxFlexLtMd?:any;
  fxFlexLtLg?:any;
  fxFlexLtXl?:any;
  fxFlexGtXs?:any;
  fxFlexGtSm?:any;
  fxFlexGtMd?:any;
  fxFlexGtLg?:any;

  fxFlexOrderXs?:any;
  fxFlexOrderSm?:any;
  fxFlexOrderMd?:any;
  fxFlexOrderLg?:any;
  fxFlexOrderXl?:any;
  fxFlexOrderLtSm?:any;
  fxFlexOrderLtMd?:any;
  fxFlexOrderLtLg?:any;
  fxFlexOrderLtXl?:any;
  fxFlexOrderGtXs?:any;
  fxFlexOrderGtSm?:any;
  fxFlexOrderGtMd?:any;
  fxFlexOrderGtLg?:any;

  fxFlexOffsetXs?:any;
  fxFlexOffsetSm?:any;
  fxFlexOffsetMd?:any;
  fxFlexOffsetLg?:any;
  fxFlexOffsetXl?:any;
  fxFlexOffsetLtSm?:any;
  fxFlexOffsetLtMd?:any;
  fxFlexOffsetLtLg?:any;
  fxFlexOffsetLtXl?:any;
  fxFlexOffsetGtXs?:any;
  fxFlexOffsetGtSm?:any;
  fxFlexOffsetGtMd?:any;
  fxFlexOffsetGtLg?:any;

  fxFlexAlignXs?:any;
  fxFlexAlignSm?:any;
  fxFlexAlignMd?:any;
  fxFlexAlignLg?:any;
  fxFlexAlignXl?:any;
  fxFlexAlignLtSm?:any;
  fxFlexAlignLtMd?:any;
  fxFlexAlignLtLg?:any;
  fxFlexAlignLtXl?:any;
  fxFlexAlignGtXs?:any;
  fxFlexAlignGtSm?:any;
  fxFlexAlignGtMd?:any;
  fxFlexAlignGtLg?:any;

  fxLayoutGap?: any;
  fxLayoutGapXs?: any;
  fxLayoutGapSm?: any;
  fxLayoutGapMd?: any;
  fxLayoutGapLg?: any;
  fxLayoutGapXl?: any;
  fxLayoutGapLtSm?: any;
  fxLayoutGapLtMd?: any;
  fxLayoutGapLtLg?: any;
  fxLayoutGapLtXl?: any;
  fxLayoutGapGtXs?: any;
  fxLayoutGapGtSm?: any;
  fxLayoutGapGtMd?: any;
  fxLayoutGapGtLg?: any;

  fxLayoutDir?: any;
  fxLayoutDirXs?: any;
  fxLayoutDirSm?: any;
  fxLayoutDirMd?: any;
  fxLayoutDirLg?: any;
  fxLayoutDirXl?: any;
  fxLayoutDirLtSm?: any;
  fxLayoutDirLtMd?: any;
  fxLayoutDirLtLg?: any;
  fxLayoutDirLtXl?: any;
  fxLayoutDirGtXs?: any;
  fxLayoutDirGtSm?: any;
  fxLayoutDirGtMd?: any;
  fxLayoutDirGtLg?: any;

  fxLayoutAlignh?: any;
  fxLayoutAlignhXs?: any;
  fxLayoutAlignhSm?: any;
  fxLayoutAlignhMd?: any;
  fxLayoutAlignhLg?: any;
  fxLayoutAlignhXl?: any;
  fxLayoutAlignhLtSm?: any;
  fxLayoutAlignhLtMd?: any;
  fxLayoutAlignhLtLg?: any;
  fxLayoutAlignhLtXl?: any;
  fxLayoutAlignhGtXs?: any;
  fxLayoutAlignhGtSm?: any;
  fxLayoutAlignhGtMd?: any;
  fxLayoutAlignhGtLg?: any;

  fxLayoutAlignv?: any;
  fxLayoutAlignvXs?: any;
  fxLayoutAlignvSm?: any;
  fxLayoutAlignvMd?: any;
  fxLayoutAlignvLg?: any;
  fxLayoutAlignvXl?: any;
  fxLayoutAlignvLtSm?: any;
  fxLayoutAlignvLtMd?: any;
  fxLayoutAlignvLtLg?: any;
  fxLayoutAlignvLtXl?: any;
  fxLayoutAlignvGtXs?: any;
  fxLayoutAlignvGtSm?: any;
  fxLayoutAlignvGtMd?: any;
  fxLayoutAlignvGtLg?: any;

  wrapping?: any;
  wrappingXs?: any;
  wrappingSm?: any;
  wrappingMd?: any;
  wrappingLg?: any;
  wrappingXl?: any;
  wrappingLtSm?: any;
  wrappingLtMd?: any;
  wrappingLtLg?: any;
  wrappingLtXl?: any;
  wrappingGtXs?: any;
  wrappingGtSm?: any;
  wrappingGtMd?: any;
  wrappingGtLg?: any;


  fxFlexFillHeaderXs?:any;
  fxFlexFillHeaderSm?:any;
  fxFlexFillHeaderMd?:any;
  fxFlexFillHeaderLg?:any;
  fxFlexFillHeaderXl?:any;
  fxFlexFillHeaderLtSm?:any;
  fxFlexFillHeaderLtMd?:any;
  fxFlexFillHeaderLtLg?:any;
  fxFlexFillHeaderLtXl?:any;
  fxFlexFillHeaderGtXs?:any;
  fxFlexFillHeaderGtSm?:any;
  fxFlexFillHeaderGtMd?:any;
  fxFlexFillHeaderGtLg?:any;

  fxFlexHeaderXs?:any;
  fxFlexHeaderSm?:any;
  fxFlexHeaderMd?:any;
  fxFlexHeaderLg?:any;
  fxFlexHeaderXl?:any;
  fxFlexHeaderLtSm?:any;
  fxFlexHeaderLtMd?:any;
  fxFlexHeaderLtLg?:any;
  fxFlexHeaderLtXl?:any;
  fxFlexHeaderGtXs?:any;
  fxFlexHeaderGtSm?:any;
  fxFlexHeaderGtMd?:any;
  fxFlexHeaderGtLg?:any;

  fxFlexOrderHeaderXs?:any;
  fxFlexOrderHeaderSm?:any;
  fxFlexOrderHeaderMd?:any;
  fxFlexOrderHeaderLg?:any;
  fxFlexOrderHeaderXl?:any;
  fxFlexOrderHeaderLtSm?:any;
  fxFlexOrderHeaderLtMd?:any;
  fxFlexOrderHeaderLtLg?:any;
  fxFlexOrderHeaderLtXl?:any;
  fxFlexOrderHeaderGtXs?:any;
  fxFlexOrderHeaderGtSm?:any;
  fxFlexOrderHeaderGtMd?:any;
  fxFlexOrderHeaderGtLg?:any;

  fxFlexOffsetHeaderXs?:any;
  fxFlexOffsetHeaderSm?:any;
  fxFlexOffsetHeaderMd?:any;
  fxFlexOffsetHeaderLg?:any;
  fxFlexOffsetHeaderXl?:any;
  fxFlexOffsetHeaderLtSm?:any;
  fxFlexOffsetHeaderLtMd?:any;
  fxFlexOffsetHeaderLtLg?:any;
  fxFlexOffsetHeaderLtXl?:any;
  fxFlexOffsetHeaderGtXs?:any;
  fxFlexOffsetHeaderGtSm?:any;
  fxFlexOffsetHeaderGtMd?:any;
  fxFlexOffsetHeaderGtLg?:any;

  fxFlexAlignHeaderXs?:any;
  fxFlexAlignHeaderSm?:any;
  fxFlexAlignHeaderMd?:any;
  fxFlexAlignHeaderLg?:any;
  fxFlexAlignHeaderXl?:any;
  fxFlexAlignHeaderLtSm?:any;
  fxFlexAlignHeaderLtMd?:any;
  fxFlexAlignHeaderLtLg?:any;
  fxFlexAlignHeaderLtXl?:any;
  fxFlexAlignHeaderGtXs?:any;
  fxFlexAlignHeaderGtSm?:any;
  fxFlexAlignHeaderGtMd?:any;
  fxFlexAlignHeaderGtLg?:any;

  fxLayoutGapHeaderXs?: any;
  fxLayoutGapHeaderSm?: any;
  fxLayoutGapHeaderMd?: any;
  fxLayoutGapHeaderLg?: any;
  fxLayoutGapHeaderXl?: any;
  fxLayoutGapHeaderLtSm?: any;
  fxLayoutGapHeaderLtMd?: any;
  fxLayoutGapHeaderLtLg?: any;
  fxLayoutGapHeaderLtXl?: any;
  fxLayoutGapHeaderGtXs?: any;
  fxLayoutGapHeaderGtSm?: any;
  fxLayoutGapHeaderGtMd?: any;
  fxLayoutGapHeaderGtLg?: any;

  fxLayoutDirHeaderXs?: any;
  fxLayoutDirHeaderSm?: any;
  fxLayoutDirHeaderMd?: any;
  fxLayoutDirHeaderLg?: any;
  fxLayoutDirHeaderXl?: any;
  fxLayoutDirHeaderLtSm?: any;
  fxLayoutDirHeaderLtMd?: any;
  fxLayoutDirHeaderLtLg?: any;
  fxLayoutDirHeaderLtXl?: any;
  fxLayoutDirHeaderGtXs?: any;
  fxLayoutDirHeaderGtSm?: any;
  fxLayoutDirHeaderGtMd?: any;
  fxLayoutDirHeaderGtLg?: any;

  fxLayoutAlignhHeaderXs?: any;
  fxLayoutAlignhHeaderSm?: any;
  fxLayoutAlignhHeaderMd?: any;
  fxLayoutAlignhHeaderLg?: any;
  fxLayoutAlignhHeaderXl?: any;
  fxLayoutAlignhHeaderLtSm?: any;
  fxLayoutAlignhHeaderLtMd?: any;
  fxLayoutAlignhHeaderLtLg?: any;
  fxLayoutAlignhHeaderLtXl?: any;
  fxLayoutAlignhHeaderGtXs?: any;
  fxLayoutAlignhHeaderGtSm?: any;
  fxLayoutAlignhHeaderGtMd?: any;
  fxLayoutAlignhHeaderGtLg?: any;

  fxLayoutAlignvHeaderXs?: any;
  fxLayoutAlignvHeaderSm?: any;
  fxLayoutAlignvHeaderMd?: any;
  fxLayoutAlignvHeaderLg?: any;
  fxLayoutAlignvHeaderXl?: any;
  fxLayoutAlignvHeaderLtSm?: any;
  fxLayoutAlignvHeaderLtMd?: any;
  fxLayoutAlignvHeaderLtLg?: any;
  fxLayoutAlignvHeaderLtXl?: any;
  fxLayoutAlignvHeaderGtXs?: any;
  fxLayoutAlignvHeaderGtSm?: any;
  fxLayoutAlignvHeaderGtMd?: any;
  fxLayoutAlignvHeaderGtLg?: any;

  wrappingHeaderXs?: any;
  wrappingHeaderSm?: any;
  wrappingHeaderMd?: any;
  wrappingHeaderLg?: any;
  wrappingHeaderXl?: any;
  wrappingHeaderLtSm?: any;
  wrappingHeaderLtMd?: any;
  wrappingHeaderLtLg?: any;
  wrappingHeaderLtXl?: any;
  wrappingHeaderGtXs?: any;
  wrappingHeaderGtSm?: any;
  wrappingHeaderGtMd?: any;
  wrappingHeaderGtLg?: any;


  fxFlexFillContentXs?:any;
  fxFlexFillContentSm?:any;
  fxFlexFillContentMd?:any;
  fxFlexFillContentLg?:any;
  fxFlexFillContentXl?:any;
  fxFlexFillContentLtSm?:any;
  fxFlexFillContentLtMd?:any;
  fxFlexFillContentLtLg?:any;
  fxFlexFillContentLtXl?:any;
  fxFlexFillContentGtXs?:any;
  fxFlexFillContentGtSm?:any;
  fxFlexFillContentGtMd?:any;
  fxFlexFillContentGtLg?:any;

  fxFlexContentXs?:any;
  fxFlexContentSm?:any;
  fxFlexContentMd?:any;
  fxFlexContentLg?:any;
  fxFlexContentXl?:any;
  fxFlexContentLtSm?:any;
  fxFlexContentLtMd?:any;
  fxFlexContentLtLg?:any;
  fxFlexContentLtXl?:any;
  fxFlexContentGtXs?:any;
  fxFlexContentGtSm?:any;
  fxFlexContentGtMd?:any;
  fxFlexContentGtLg?:any;

  fxFlexOrderContentXs?:any;
  fxFlexOrderContentSm?:any;
  fxFlexOrderContentMd?:any;
  fxFlexOrderContentLg?:any;
  fxFlexOrderContentXl?:any;
  fxFlexOrderContentLtSm?:any;
  fxFlexOrderContentLtMd?:any;
  fxFlexOrderContentLtLg?:any;
  fxFlexOrderContentLtXl?:any;
  fxFlexOrderContentGtXs?:any;
  fxFlexOrderContentGtSm?:any;
  fxFlexOrderContentGtMd?:any;
  fxFlexOrderContentGtLg?:any;

  fxFlexOffsetContentXs?:any;
  fxFlexOffsetContentSm?:any;
  fxFlexOffsetContentMd?:any;
  fxFlexOffsetContentLg?:any;
  fxFlexOffsetContentXl?:any;
  fxFlexOffsetContentLtSm?:any;
  fxFlexOffsetContentLtMd?:any;
  fxFlexOffsetContentLtLg?:any;
  fxFlexOffsetContentLtXl?:any;
  fxFlexOffsetContentGtXs?:any;
  fxFlexOffsetContentGtSm?:any;
  fxFlexOffsetContentGtMd?:any;
  fxFlexOffsetContentGtLg?:any;

  fxFlexAlignContentXs?:any;
  fxFlexAlignContentSm?:any;
  fxFlexAlignContentMd?:any;
  fxFlexAlignContentLg?:any;
  fxFlexAlignContentXl?:any;
  fxFlexAlignContentLtSm?:any;
  fxFlexAlignContentLtMd?:any;
  fxFlexAlignContentLtLg?:any;
  fxFlexAlignContentLtXl?:any;
  fxFlexAlignContentGtXs?:any;
  fxFlexAlignContentGtSm?:any;
  fxFlexAlignContentGtMd?:any;
  fxFlexAlignContentGtLg?:any;

  fxLayoutGapContentXs?: any;
  fxLayoutGapContentSm?: any;
  fxLayoutGapContentMd?: any;
  fxLayoutGapContentLg?: any;
  fxLayoutGapContentXl?: any;
  fxLayoutGapContentLtSm?: any;
  fxLayoutGapContentLtMd?: any;
  fxLayoutGapContentLtLg?: any;
  fxLayoutGapContentLtXl?: any;
  fxLayoutGapContentGtXs?: any;
  fxLayoutGapContentGtSm?: any;
  fxLayoutGapContentGtMd?: any;
  fxLayoutGapContentGtLg?: any;

  fxLayoutDirContentXs?: any;
  fxLayoutDirContentSm?: any;
  fxLayoutDirContentMd?: any;
  fxLayoutDirContentLg?: any;
  fxLayoutDirContentXl?: any;
  fxLayoutDirContentLtSm?: any;
  fxLayoutDirContentLtMd?: any;
  fxLayoutDirContentLtLg?: any;
  fxLayoutDirContentLtXl?: any;
  fxLayoutDirContentGtXs?: any;
  fxLayoutDirContentGtSm?: any;
  fxLayoutDirContentGtMd?: any;
  fxLayoutDirContentGtLg?: any;

  fxLayoutAlignhContentXs?: any;
  fxLayoutAlignhContentSm?: any;
  fxLayoutAlignhContentMd?: any;
  fxLayoutAlignhContentLg?: any;
  fxLayoutAlignhContentXl?: any;
  fxLayoutAlignhContentLtSm?: any;
  fxLayoutAlignhContentLtMd?: any;
  fxLayoutAlignhContentLtLg?: any;
  fxLayoutAlignhContentLtXl?: any;
  fxLayoutAlignhContentGtXs?: any;
  fxLayoutAlignhContentGtSm?: any;
  fxLayoutAlignhContentGtMd?: any;
  fxLayoutAlignhContentGtLg?: any;

  fxLayoutAlignvContentXs?: any;
  fxLayoutAlignvContentSm?: any;
  fxLayoutAlignvContentMd?: any;
  fxLayoutAlignvContentLg?: any;
  fxLayoutAlignvContentXl?: any;
  fxLayoutAlignvContentLtSm?: any;
  fxLayoutAlignvContentLtMd?: any;
  fxLayoutAlignvContentLtLg?: any;
  fxLayoutAlignvContentLtXl?: any;
  fxLayoutAlignvContentGtXs?: any;
  fxLayoutAlignvContentGtSm?: any;
  fxLayoutAlignvContentGtMd?: any;
  fxLayoutAlignvContentGtLg?: any;

  wrappingContentXs?: any;
  wrappingContentSm?: any;
  wrappingContentMd?: any;
  wrappingContentLg?: any;
  wrappingContentXl?: any;
  wrappingContentLtSm?: any;
  wrappingContentLtMd?: any;
  wrappingContentLtLg?: any;
  wrappingContentLtXl?: any;
  wrappingContentGtXs?: any;
  wrappingContentGtSm?: any;
  wrappingContentGtMd?: any;
  wrappingContentGtLg?: any;

  fxFlexFillFooterXs?:any;
  fxFlexFillFooterSm?:any;
  fxFlexFillFooterMd?:any;
  fxFlexFillFooterLg?:any;
  fxFlexFillFooterXl?:any;
  fxFlexFillFooterLtSm?:any;
  fxFlexFillFooterLtMd?:any;
  fxFlexFillFooterLtLg?:any;
  fxFlexFillFooterLtXl?:any;
  fxFlexFillFooterGtXs?:any;
  fxFlexFillFooterGtSm?:any;
  fxFlexFillFooterGtMd?:any;
  fxFlexFillFooterGtLg?:any;

  fxFlexFooterXs?:any;
  fxFlexFooterSm?:any;
  fxFlexFooterMd?:any;
  fxFlexFooterLg?:any;
  fxFlexFooterXl?:any;
  fxFlexFooterLtSm?:any;
  fxFlexFooterLtMd?:any;
  fxFlexFooterLtLg?:any;
  fxFlexFooterLtXl?:any;
  fxFlexFooterGtXs?:any;
  fxFlexFooterGtSm?:any;
  fxFlexFooterGtMd?:any;
  fxFlexFooterGtLg?:any;

  fxFlexOrderFooterXs?:any;
  fxFlexOrderFooterSm?:any;
  fxFlexOrderFooterMd?:any;
  fxFlexOrderFooterLg?:any;
  fxFlexOrderFooterXl?:any;
  fxFlexOrderFooterLtSm?:any;
  fxFlexOrderFooterLtMd?:any;
  fxFlexOrderFooterLtLg?:any;
  fxFlexOrderFooterLtXl?:any;
  fxFlexOrderFooterGtXs?:any;
  fxFlexOrderFooterGtSm?:any;
  fxFlexOrderFooterGtMd?:any;
  fxFlexOrderFooterGtLg?:any;

  fxFlexOffsetFooterXs?:any;
  fxFlexOffsetFooterSm?:any;
  fxFlexOffsetFooterMd?:any;
  fxFlexOffsetFooterLg?:any;
  fxFlexOffsetFooterXl?:any;
  fxFlexOffsetFooterLtSm?:any;
  fxFlexOffsetFooterLtMd?:any;
  fxFlexOffsetFooterLtLg?:any;
  fxFlexOffsetFooterLtXl?:any;
  fxFlexOffsetFooterGtXs?:any;
  fxFlexOffsetFooterGtSm?:any;
  fxFlexOffsetFooterGtMd?:any;
  fxFlexOffsetFooterGtLg?:any;

  fxFlexAlignFooterXs?:any;
  fxFlexAlignFooterSm?:any;
  fxFlexAlignFooterMd?:any;
  fxFlexAlignFooterLg?:any;
  fxFlexAlignFooterXl?:any;
  fxFlexAlignFooterLtSm?:any;
  fxFlexAlignFooterLtMd?:any;
  fxFlexAlignFooterLtLg?:any;
  fxFlexAlignFooterLtXl?:any;
  fxFlexAlignFooterGtXs?:any;
  fxFlexAlignFooterGtSm?:any;
  fxFlexAlignFooterGtMd?:any;
  fxFlexAlignFooterGtLg?:any;

  fxLayoutGapFooterXs?: any;
  fxLayoutGapFooterSm?: any;
  fxLayoutGapFooterMd?: any;
  fxLayoutGapFooterLg?: any;
  fxLayoutGapFooterXl?: any;
  fxLayoutGapFooterLtSm?: any;
  fxLayoutGapFooterLtMd?: any;
  fxLayoutGapFooterLtLg?: any;
  fxLayoutGapFooterLtXl?: any;
  fxLayoutGapFooterGtXs?: any;
  fxLayoutGapFooterGtSm?: any;
  fxLayoutGapFooterGtMd?: any;
  fxLayoutGapFooterGtLg?: any;

  fxLayoutDirFooterXs?: any;
  fxLayoutDirFooterSm?: any;
  fxLayoutDirFooterMd?: any;
  fxLayoutDirFooterLg?: any;
  fxLayoutDirFooterXl?: any;
  fxLayoutDirFooterLtSm?: any;
  fxLayoutDirFooterLtMd?: any;
  fxLayoutDirFooterLtLg?: any;
  fxLayoutDirFooterLtXl?: any;
  fxLayoutDirFooterGtXs?: any;
  fxLayoutDirFooterGtSm?: any;
  fxLayoutDirFooterGtMd?: any;
  fxLayoutDirFooterGtLg?: any;

  fxLayoutAlignhFooterXs?: any;
  fxLayoutAlignhFooterSm?: any;
  fxLayoutAlignhFooterMd?: any;
  fxLayoutAlignhFooterLg?: any;
  fxLayoutAlignhFooterXl?: any;
  fxLayoutAlignhFooterLtSm?: any;
  fxLayoutAlignhFooterLtMd?: any;
  fxLayoutAlignhFooterLtLg?: any;
  fxLayoutAlignhFooterLtXl?: any;
  fxLayoutAlignhFooterGtXs?: any;
  fxLayoutAlignhFooterGtSm?: any;
  fxLayoutAlignhFooterGtMd?: any;
  fxLayoutAlignhFooterGtLg?: any;

  fxLayoutAlignvFooterXs?: any;
  fxLayoutAlignvFooterSm?: any;
  fxLayoutAlignvFooterMd?: any;
  fxLayoutAlignvFooterLg?: any;
  fxLayoutAlignvFooterXl?: any;
  fxLayoutAlignvFooterLtSm?: any;
  fxLayoutAlignvFooterLtMd?: any;
  fxLayoutAlignvFooterLtLg?: any;
  fxLayoutAlignvFooterLtXl?: any;
  fxLayoutAlignvFooterGtXs?: any;
  fxLayoutAlignvFooterGtSm?: any;
  fxLayoutAlignvFooterGtMd?: any;
  fxLayoutAlignvFooterGtLg?: any;

  wrappingFooterXs?: any;
  wrappingFooterSm?: any;
  wrappingFooterMd?: any;
  wrappingFooterLg?: any;
  wrappingFooterXl?: any;
  wrappingFooterLtSm?: any;
  wrappingFooterLtMd?: any;
  wrappingFooterLtLg?: any;
  wrappingFooterLtXl?: any;
  wrappingFooterGtXs?: any;
  wrappingFooterGtSm?: any;
  wrappingFooterGtMd?: any;
  wrappingFooterGtLg?: any;


  fxFlexFillActionXs?:any;
  fxFlexFillActionSm?:any;
  fxFlexFillActionMd?:any;
  fxFlexFillActionLg?:any;
  fxFlexFillActionXl?:any;
  fxFlexFillActionLtSm?:any;
  fxFlexFillActionLtMd?:any;
  fxFlexFillActionLtLg?:any;
  fxFlexFillActionLtXl?:any;
  fxFlexFillActionGtXs?:any;
  fxFlexFillActionGtSm?:any;
  fxFlexFillActionGtMd?:any;
  fxFlexFillActionGtLg?:any;

  fxFlexActionXs?:any;
  fxFlexActionSm?:any;
  fxFlexActionMd?:any;
  fxFlexActionLg?:any;
  fxFlexActionXl?:any;
  fxFlexActionLtSm?:any;
  fxFlexActionLtMd?:any;
  fxFlexActionLtLg?:any;
  fxFlexActionLtXl?:any;
  fxFlexActionGtXs?:any;
  fxFlexActionGtSm?:any;
  fxFlexActionGtMd?:any;
  fxFlexActionGtLg?:any;

  fxFlexOrderActionXs?:any;
  fxFlexOrderActionSm?:any;
  fxFlexOrderActionMd?:any;
  fxFlexOrderActionLg?:any;
  fxFlexOrderActionXl?:any;
  fxFlexOrderActionLtSm?:any;
  fxFlexOrderActionLtMd?:any;
  fxFlexOrderActionLtLg?:any;
  fxFlexOrderActionLtXl?:any;
  fxFlexOrderActionGtXs?:any;
  fxFlexOrderActionGtSm?:any;
  fxFlexOrderActionGtMd?:any;
  fxFlexOrderActionGtLg?:any;

  fxFlexOffsetActionXs?:any;
  fxFlexOffsetActionSm?:any;
  fxFlexOffsetActionMd?:any;
  fxFlexOffsetActionLg?:any;
  fxFlexOffsetActionXl?:any;
  fxFlexOffsetActionLtSm?:any;
  fxFlexOffsetActionLtMd?:any;
  fxFlexOffsetActionLtLg?:any;
  fxFlexOffsetActionLtXl?:any;
  fxFlexOffsetActionGtXs?:any;
  fxFlexOffsetActionGtSm?:any;
  fxFlexOffsetActionGtMd?:any;
  fxFlexOffsetActionGtLg?:any;

  fxFlexAlignActionXs?:any;
  fxFlexAlignActionSm?:any;
  fxFlexAlignActionMd?:any;
  fxFlexAlignActionLg?:any;
  fxFlexAlignActionXl?:any;
  fxFlexAlignActionLtSm?:any;
  fxFlexAlignActionLtMd?:any;
  fxFlexAlignActionLtLg?:any;
  fxFlexAlignActionLtXl?:any;
  fxFlexAlignActionGtXs?:any;
  fxFlexAlignActionGtSm?:any;
  fxFlexAlignActionGtMd?:any;
  fxFlexAlignActionGtLg?:any;

  fxLayoutGapActionXs?: any;
  fxLayoutGapActionSm?: any;
  fxLayoutGapActionMd?: any;
  fxLayoutGapActionLg?: any;
  fxLayoutGapActionXl?: any;
  fxLayoutGapActionLtSm?: any;
  fxLayoutGapActionLtMd?: any;
  fxLayoutGapActionLtLg?: any;
  fxLayoutGapActionLtXl?: any;
  fxLayoutGapActionGtXs?: any;
  fxLayoutGapActionGtSm?: any;
  fxLayoutGapActionGtMd?: any;
  fxLayoutGapActionGtLg?: any;

  fxLayoutDirActionXs?: any;
  fxLayoutDirActionSm?: any;
  fxLayoutDirActionMd?: any;
  fxLayoutDirActionLg?: any;
  fxLayoutDirActionXl?: any;
  fxLayoutDirActionLtSm?: any;
  fxLayoutDirActionLtMd?: any;
  fxLayoutDirActionLtLg?: any;
  fxLayoutDirActionLtXl?: any;
  fxLayoutDirActionGtXs?: any;
  fxLayoutDirActionGtSm?: any;
  fxLayoutDirActionGtMd?: any;
  fxLayoutDirActionGtLg?: any;

  fxLayoutAlignhActionXs?: any;
  fxLayoutAlignhActionSm?: any;
  fxLayoutAlignhActionMd?: any;
  fxLayoutAlignhActionLg?: any;
  fxLayoutAlignhActionXl?: any;
  fxLayoutAlignhActionLtSm?: any;
  fxLayoutAlignhActionLtMd?: any;
  fxLayoutAlignhActionLtLg?: any;
  fxLayoutAlignhActionLtXl?: any;
  fxLayoutAlignhActionGtXs?: any;
  fxLayoutAlignhActionGtSm?: any;
  fxLayoutAlignhActionGtMd?: any;
  fxLayoutAlignhActionGtLg?: any;

  fxLayoutAlignvActionXs?: any;
  fxLayoutAlignvActionSm?: any;
  fxLayoutAlignvActionMd?: any;
  fxLayoutAlignvActionLg?: any;
  fxLayoutAlignvActionXl?: any;
  fxLayoutAlignvActionLtSm?: any;
  fxLayoutAlignvActionLtMd?: any;
  fxLayoutAlignvActionLtLg?: any;
  fxLayoutAlignvActionLtXl?: any;
  fxLayoutAlignvActionGtXs?: any;
  fxLayoutAlignvActionGtSm?: any;
  fxLayoutAlignvActionGtMd?: any;
  fxLayoutAlignvActionGtLg?: any;

  wrappingActionXs?: any;
  wrappingActionSm?: any;
  wrappingActionMd?: any;
  wrappingActionLg?: any;
  wrappingActionXl?: any;
  wrappingActionLtSm?: any;
  wrappingActionLtMd?: any;
  wrappingActionLtLg?: any;
  wrappingActionLtXl?: any;
  wrappingActionGtXs?: any;
  wrappingActionGtSm?: any;
  wrappingActionGtMd?: any;
  wrappingActionGtLg?: any;

  fxFlexFillCard?:any;
  fxFlexFillCardXs?:any;
  fxFlexFillCardSm?:any;
  fxFlexFillCardMd?:any;
  fxFlexFillCardLg?:any;
  fxFlexFillCardXl?:any;
  fxFlexFillCardLtSm?:any;
  fxFlexFillCardLtMd?:any;
  fxFlexFillCardLtLg?:any;
  fxFlexFillCardLtXl?:any;
  fxFlexFillCardGtXs?:any;
  fxFlexFillCardGtSm?:any;
  fxFlexFillCardGtMd?:any;
  fxFlexFillCardGtLg?:any;

  fxFlexCard?:any;
  fxFlexCardXs?:any;
  fxFlexCardSm?:any;
  fxFlexCardMd?:any;
  fxFlexCardLg?:any;
  fxFlexCardXl?:any;
  fxFlexCardLtSm?:any;
  fxFlexCardLtMd?:any;
  fxFlexCardLtLg?:any;
  fxFlexCardLtXl?:any;
  fxFlexCardGtXs?:any;
  fxFlexCardGtSm?:any;
  fxFlexCardGtMd?:any;
  fxFlexCardGtLg?:any;

  fxFlexOrderCard?:any;
  fxFlexOrderCardXs?:any;
  fxFlexOrderCardSm?:any;
  fxFlexOrderCardMd?:any;
  fxFlexOrderCardLg?:any;
  fxFlexOrderCardXl?:any;
  fxFlexOrderCardLtSm?:any;
  fxFlexOrderCardLtMd?:any;
  fxFlexOrderCardLtLg?:any;
  fxFlexOrderCardLtXl?:any;
  fxFlexOrderCardGtXs?:any;
  fxFlexOrderCardGtSm?:any;
  fxFlexOrderCardGtMd?:any;
  fxFlexOrderCardGtLg?:any;

  fxFlexOffsetCard?:any;
  fxFlexOffsetCardXs?:any;
  fxFlexOffsetCardSm?:any;
  fxFlexOffsetCardMd?:any;
  fxFlexOffsetCardLg?:any;
  fxFlexOffsetCardXl?:any;
  fxFlexOffsetCardLtSm?:any;
  fxFlexOffsetCardLtMd?:any;
  fxFlexOffsetCardLtLg?:any;
  fxFlexOffsetCardLtXl?:any;
  fxFlexOffsetCardGtXs?:any;
  fxFlexOffsetCardGtSm?:any;
  fxFlexOffsetCardGtMd?:any;
  fxFlexOffsetCardGtLg?:any;

  fxFlexAlignCard?:any;
  fxFlexAlignCardXs?:any;
  fxFlexAlignCardSm?:any;
  fxFlexAlignCardMd?:any;
  fxFlexAlignCardLg?:any;
  fxFlexAlignCardXl?:any;
  fxFlexAlignCardLtSm?:any;
  fxFlexAlignCardLtMd?:any;
  fxFlexAlignCardLtLg?:any;
  fxFlexAlignCardLtXl?:any;
  fxFlexAlignCardGtXs?:any;
  fxFlexAlignCardGtSm?:any;
  fxFlexAlignCardGtMd?:any;
  fxFlexAlignCardGtLg?:any;

  fxLayoutGapCard?: any;
  fxLayoutGapCardXs?: any;
  fxLayoutGapCardSm?: any;
  fxLayoutGapCardMd?: any;
  fxLayoutGapCardLg?: any;
  fxLayoutGapCardXl?: any;
  fxLayoutGapCardLtSm?: any;
  fxLayoutGapCardLtMd?: any;
  fxLayoutGapCardLtLg?: any;
  fxLayoutGapCardLtXl?: any;
  fxLayoutGapCardGtXs?: any;
  fxLayoutGapCardGtSm?: any;
  fxLayoutGapCardGtMd?: any;
  fxLayoutGapCardGtLg?: any;

  fxLayoutDirCard?: any;
  fxLayoutDirCardXs?: any;
  fxLayoutDirCardSm?: any;
  fxLayoutDirCardMd?: any;
  fxLayoutDirCardLg?: any;
  fxLayoutDirCardXl?: any;
  fxLayoutDirCardLtSm?: any;
  fxLayoutDirCardLtMd?: any;
  fxLayoutDirCardLtLg?: any;
  fxLayoutDirCardLtXl?: any;
  fxLayoutDirCardGtXs?: any;
  fxLayoutDirCardGtSm?: any;
  fxLayoutDirCardGtMd?: any;
  fxLayoutDirCardGtLg?: any;

  fxLayoutAlignhCard?: any;
  fxLayoutAlignhCardXs?: any;
  fxLayoutAlignhCardSm?: any;
  fxLayoutAlignhCardMd?: any;
  fxLayoutAlignhCardLg?: any;
  fxLayoutAlignhCardXl?: any;
  fxLayoutAlignhCardLtSm?: any;
  fxLayoutAlignhCardLtMd?: any;
  fxLayoutAlignhCardLtLg?: any;
  fxLayoutAlignhCardLtXl?: any;
  fxLayoutAlignhCardGtXs?: any;
  fxLayoutAlignhCardGtSm?: any;
  fxLayoutAlignhCardGtMd?: any;
  fxLayoutAlignhCardGtLg?: any;

  fxLayoutAlignvCard?: any;
  fxLayoutAlignvCardXs?: any;
  fxLayoutAlignvCardSm?: any;
  fxLayoutAlignvCardMd?: any;
  fxLayoutAlignvCardLg?: any;
  fxLayoutAlignvCardXl?: any;
  fxLayoutAlignvCardLtSm?: any;
  fxLayoutAlignvCardLtMd?: any;
  fxLayoutAlignvCardLtLg?: any;
  fxLayoutAlignvCardLtXl?: any;
  fxLayoutAlignvCardGtXs?: any;
  fxLayoutAlignvCardGtSm?: any;
  fxLayoutAlignvCardGtMd?: any;
  fxLayoutAlignvCardGtLg?: any;

  wrappingCard?: any;
  wrappingCardXs?: any;
  wrappingCardSm?: any;
  wrappingCardMd?: any;
  wrappingCardLg?: any;
  wrappingCardXl?: any;
  wrappingCardLtSm?: any;
  wrappingCardLtMd?: any;
  wrappingCardLtLg?: any;
  wrappingCardLtXl?: any;
  wrappingCardGtXs?: any;
  wrappingCardGtSm?: any;
  wrappingCardGtMd?: any;
  wrappingCardGtLg?: any;
  contenteditable?:any;
  enterprise?:any;
  valueKeyF?:any;
  suffixType?: any;
  prefixType?: any;
  state?:any;
  stepControl?:any;
  disableripple?: any;
  matStepperNext?:any;
  matStepperPrevious?:any;
  matStepContent?:any;
  active?:any;
  tabindex?:any;
  btnType?: any;
  forForm?: any;
  spellcheck?:any;
  formaction?: any;
  formenctype?: any;
  formmethod?: any;
  formnovalidate?: any;
  formtarget?: any;
  hintMessageAlignment?: any;
  cardHeader?: any;
  cardImage?: any;
  src?:any;
  alt?:any;
  alignbutton?:any;
  directiveImg?:boolean;
  cardContent?: any;
  cardFooter?:any;
  cardAction?: any;
  cardGroup?:any;
  cardImageUrl?: any;
  cardAvatar?: any;
  cardTitle?: any;
  cardGroupSubTitle?:any;
  cardGroupTitle?:any;
  cardSubtitle?: any;
  srcGroup?:any;
  groupDirective?:any;
  headerDirective?:any;
  headerOrGroup?:boolean;
  matPanelTitle?: any;
  matPanelDescription?: any;
  contentHeight?: any;
  footerHeight?: any;
  accesskey?:any;
  
  container?:any;
  iconInformation?:any;
  fxLayout?: any;
  fxLayoutAlign?: any;

  fxFill?: any;
  fxFlex?: any;
  fxFlexOffset?: any;
  fxFlexAlign?: any;
  fxFlexOrder?: any;
  fxFlexFill?:any;

  fxLayoutHeader?: any;
  fxLayoutDirHeader?: any;
  fxLayoutAlignHeader?: any;
  fxLayoutAlignhHeader?: any;
  fxLayoutAlignvHeader?: any;
  fxFillHeader?: any;
  fxLayoutGapHeader?: any;
  fxFlexHeader?: any;
  fxFlexOffsetHeader?: any;
  fxFlexAlignHeader?: any;
  fxFlexOrderHeader?: any;
  wrappingHeader?: any;
  fxFlexFillHeader?:any;

  fxLayoutContent?: any;
  fxLayoutDirContent?: any;
  fxLayoutAlignContent?: any;
  fxLayoutAlignhContent?: any;
  fxLayoutAlignvContent?: any;
  fxFillContent?: any;
  fxLayoutGapContent?: any;
  fxFlexContent?: any;
  fxFlexOffsetContent?: any;
  fxFlexAlignContent?: any;
  fxFlexOrderContent?: any;
  wrappingContent?: any;
  fxFlexFillContent?:any;

  fxLayoutAction?: any;
  fxLayoutDirAction?: any;
  fxLayoutAlignAction?: any;
  fxLayoutAlignhAction?: any;
  fxLayoutAlignvAction?: any;
  fxFillAction?: any;
  fxLayoutGapAction?: any;
  fxFlexAction?: any;
  fxFlexOffsetAction?: any;
  fxFlexAlignAction?: any;
  fxFlexOrderAction?: any;
  wrappingAction?: any;
  fxFlexFillAction?:any;

  fxLayoutFooter?: any;
  fxLayoutDirFooter?: any;
  fxLayoutAlignFooter?: any;
  fxLayoutAlignhFooter?: any;
  fxLayoutAlignvFooter?: any;
  fxFillFooter?: any;
  fxLayoutGapFooter?: any;
  fxFlexFooter?: any;
  fxFlexOffsetFooter?: any;
  fxFlexAlignFooter?: any;
  fxFlexOrderFooter?: any;
  wrappingFooter?: any;
  fxFlexFillFooter?:any;

  isFormField?: boolean;
  formControl?:any;
  formControlStart?:any;
  formControlEnd?:any;
  mode?:any;
  iconval?:any;
  variable?: {
    variableType: string;
    variableData?: any;
    apiUrl?: any;
    requestType?: any;
    variableName?: string;
    serviceName?: string;
    methodName?: string;
    parameter?: any;
  };
  grid?: boolean;
  gridOverGrid?: boolean;
  isNodeSelected?: boolean;
  autoActiveFirstOption?: boolean;
  inset?: boolean;
  vertical?: boolean;
  text?: string;
  textWidgets?: boolean;
  sideNavOrDrawer?:any;
  addSideNavContent?:any;
  addSideNavLeft?:any;
  addSideNavRight?:any;
  autosize?:any;
  hasBackdrop?:any;
  modeLeft?:any,
  autoFocusLeft?:any;
  disableCloseLeft?:any;
  fixedBottomGapLeft?:any;
  fixedInViewportLeft?:any;
  fixedTopGapLeft?:any;
  openedLeft?:any;
  modeRight?:any;
  autoFocusRight?:any;
  disableCloseRight?:any;
  fixedBottomGapRight?:any;
  fixedInViewportRight?:any;
  fixedTopGapRight?:any;
  openedRight?:any;

  fxFlexFillSideNavcontainer?:any;
  fxFlexFillSideNavcontainerXs?:any;
  fxFlexFillSideNavcontainerSm?:any;
  fxFlexFillSideNavcontainerMd?:any;
  fxFlexFillSideNavcontainerLg?:any;
  fxFlexFillSideNavcontainerXl?:any;
  fxFlexFillSideNavcontainerLtSm?:any;
  fxFlexFillSideNavcontainerLtMd?:any;
  fxFlexFillSideNavcontainerLtLg?:any;
  fxFlexFillSideNavcontainerLtXl?:any;
  fxFlexFillSideNavcontainerGtXs?:any;
  fxFlexFillSideNavcontainerGtSm?:any;
  fxFlexFillSideNavcontainerGtMd?:any;
  fxFlexFillSideNavcontainerGtLg?:any;

  fxFlexLeft?:any;
  fxFlexLeftXs?:any;
  fxFlexLeftSm?:any;
  fxFlexLeftMd?:any;
  fxFlexLeftLg?:any;
  fxFlexLeftXl?:any;
  fxFlexLeftLtSm?:any;
  fxFlexLeftLtMd?:any;
  fxFlexLeftLtLg?:any
  fxFlexLeftLtXl?:any;
  fxFlexLeftGtXs?:any;
  fxFlexLeftGtSm?:any;
  fxFlexLeftGtMd?:any;
  fxFlexLeftGtLg?:any;
  
  fxFlexRight?:any;
  fxFlexRightXs?:any;
  fxFlexRightSm?:any;
  fxFlexRightMd?:any;
  fxFlexRightLg?:any;
  fxFlexRightXl?:any;
  fxFlexRightLtSm?:any;
  fxFlexRightLtMd?:any;
  fxFlexRightLtLg?:any;
  fxFlexRightLtXl?:any;
  fxFlexRightGtXs?:any;
  fxFlexRightGtSm?:any;
  fxFlexRightGtMd?:any;
  fxFlexRightGtLg?:any;

  fxFlexOrderSideNavcontainer?:any;
  fxFlexOrderSideNavcontainerXs?:any;
  fxFlexOrderSideNavcontainerSm?:any;
  fxFlexOrderSideNavcontainerMd?:any;
  fxFlexOrderSideNavcontainerLg?:any;
  fxFlexOrderSideNavcontainerXl?:any;
  fxFlexOrderSideNavcontainerLtSm?:any;
  fxFlexOrderSideNavcontainerLtMd?:any;
  fxFlexOrderSideNavcontainerLtLg?:any;
  fxFlexOrderSideNavcontainerLtXl?:any;
  fxFlexOrderSideNavcontainerGtXs?:any;
  fxFlexOrderSideNavcontainerGtSm?:any;
  fxFlexOrderSideNavcontainerGtMd?:any;
  fxFlexOrderSideNavcontainerGtLg?:any;

  fxFlexOffsetSideNavcontainer?:any;
  fxFlexOffsetSideNavcontainerXs?:any;
  fxFlexOffsetSideNavcontainerSm?:any;
  fxFlexOffsetSideNavcontainerMd?:any;
  fxFlexOffsetSideNavcontainerLg?:any;
  fxFlexOffsetSideNavcontainerXl?:any;
  fxFlexOffsetSideNavcontainerLtSm?:any;
  fxFlexOffsetSideNavcontainerLtMd?:any;
  fxFlexOffsetSideNavcontainerLtLg?:any;
  fxFlexOffsetSideNavcontainerLtXl?:any;
  fxFlexOffsetSideNavcontainerGtXs?:any;
  fxFlexOffsetSideNavcontainerGtSm?:any;
  fxFlexOffsetSideNavcontainerGtMd?:any;
  fxFlexOffsetSideNavcontainerGtLg?:any;

  fxFlexAlignSideNavcontainer?:any;
  fxFlexAlignSideNavcontainerXs?:any;
  fxFlexAlignSideNavcontainerSm?:any;
  fxFlexAlignSideNavcontainerMd?:any;
  fxFlexAlignSideNavcontainerLg?:any;
  fxFlexAlignSideNavcontainerXl?:any;
  fxFlexAlignSideNavcontainerLtSm?:any;
  fxFlexAlignSideNavcontainerLtMd?:any;
  fxFlexAlignSideNavcontainerLtLg?:any;
  fxFlexAlignSideNavcontainerLtXl?:any;
  fxFlexAlignSideNavcontainerGtXs?:any;
  fxFlexAlignSideNavcontainerGtSm?:any;
  fxFlexAlignSideNavcontainerGtMd?:any;
  fxFlexAlignSideNavcontainerGtLg?:any;

  fxLayoutGapSideNavcontainer?: any;
  fxLayoutGapSideNavcontainerXs?: any;
  fxLayoutGapSideNavcontainerSm?: any;
  fxLayoutGapSideNavcontainerMd?: any;
  fxLayoutGapSideNavcontainerLg?: any;
  fxLayoutGapSideNavcontainerXl?: any;
  fxLayoutGapSideNavcontainerLtSm?: any;
  fxLayoutGapSideNavcontainerLtMd?: any;
  fxLayoutGapSideNavcontainerLtLg?: any;
  fxLayoutGapSideNavcontainerLtXl?: any;
  fxLayoutGapSideNavcontainerGtXs?: any;
  fxLayoutGapSideNavcontainerGtSm?: any;
  fxLayoutGapSideNavcontainerGtMd?: any;
  fxLayoutGapSideNavcontainerGtLg?: any;

  fxLayoutDirSideNavcontainer?: any;
  fxLayoutDirSideNavcontainerXs?: any;
  fxLayoutDirSideNavcontainerSm?: any;
  fxLayoutDirSideNavcontainerMd?: any;
  fxLayoutDirSideNavcontainerLg?: any;
  fxLayoutDirSideNavcontainerXl?: any;
  fxLayoutDirSideNavcontainerLtSm?: any;
  fxLayoutDirSideNavcontainerLtMd?: any;
  fxLayoutDirSideNavcontainerLtLg?: any;
  fxLayoutDirSideNavcontainerLtXl?: any;
  fxLayoutDirSideNavcontainerGtXs?: any;
  fxLayoutDirSideNavcontainerGtSm?: any;
  fxLayoutDirSideNavcontainerGtMd?: any;
  fxLayoutDirSideNavcontainerGtLg?: any;

  fxLayoutAlignhSideNavcontainer?: any;
  fxLayoutAlignhSideNavcontainerXs?: any;
  fxLayoutAlignhSideNavcontainerSm?: any;
  fxLayoutAlignhSideNavcontainerMd?: any;
  fxLayoutAlignhSideNavcontainerLg?: any;
  fxLayoutAlignhSideNavcontainerXl?: any;
  fxLayoutAlignhSideNavcontainerLtSm?: any;
  fxLayoutAlignhSideNavcontainerLtMd?: any;
  fxLayoutAlignhSideNavcontainerLtLg?: any;
  fxLayoutAlignhSideNavcontainerLtXl?: any;
  fxLayoutAlignhSideNavcontainerGtXs?: any;
  fxLayoutAlignhSideNavcontainerGtSm?: any;
  fxLayoutAlignhSideNavcontainerGtMd?: any;
  fxLayoutAlignhSideNavcontainerGtLg?: any;

  fxLayoutAlignvSideNavcontainer?: any;
  fxLayoutAlignvSideNavcontainerXs?: any;
  fxLayoutAlignvSideNavcontainerSm?: any;
  fxLayoutAlignvSideNavcontainerMd?: any;
  fxLayoutAlignvSideNavcontainerLg?: any;
  fxLayoutAlignvSideNavcontainerXl?: any;
  fxLayoutAlignvSideNavcontainerLtSm?: any;
  fxLayoutAlignvSideNavcontainerLtMd?: any;
  fxLayoutAlignvSideNavcontainerLtLg?: any;
  fxLayoutAlignvSideNavcontainerLtXl?: any;
  fxLayoutAlignvSideNavcontainerGtXs?: any;
  fxLayoutAlignvSideNavcontainerGtSm?: any;
  fxLayoutAlignvSideNavcontainerGtMd?: any;
  fxLayoutAlignvSideNavcontainerGtLg?: any;

  wrappingSideNavcontainer?: any;
  wrappingSideNavcontainerXs?: any;
  wrappingSideNavcontainerSm?: any;
  wrappingSideNavcontainerMd?: any;
  wrappingSideNavcontainerLg?: any;
  wrappingSideNavcontainerXl?: any;
  wrappingSideNavcontainerLtSm?: any;
  wrappingSideNavcontainerLtMd?: any;
  wrappingSideNavcontainerLtLg?: any;
  wrappingSideNavcontainerLtXl?: any;
  wrappingSideNavcontainerGtXs?: any;
  wrappingSideNavcontainerGtSm?: any;
  wrappingSideNavcontainerGtMd?: any;
  wrappingSideNavcontainerGtLg?: any;

  matBadgeSize?: string,
  matBadge?: number,
  matBadgeColor?: string,
  matBadgePosition?: string,
  matBadgeOverlap?: boolean,
  matbadgehidden?: boolean,
  matBadgeDisabled?:boolean,
  matBadgeDescription?:string,
  matTooltipDisabled? : boolean
  matTooltipHideDelay? : number
  matTooltip? : string
  matTooltipPosition? : string
  matTooltipPositionAtOrigin? : boolean
  matTooltipShowDelay? : number
  matTooltipClass? : any
  matTooltipTouchGestures? : string

}
export interface ToggleProps {
  label?: string,
  value: string,
  options: { svgIcon?: string, title?: string, icon?: string; value: string, tooltip?: string }[],
}
export interface TagListItem {
 cssClassName:string,
 type:string,
 tagName:string,
}
export interface SelectionProps {
  label?: string,
  value: string,
  options: string[] | { tooltip?: string, displayValue?: string, value: string, icon?: string; svgIcon?: string, disabled?: boolean }[],
}
export interface StyleSection {
  
  type: string,
  name: string,
  properties: [],
  values?: {}
  
}
export interface ShadowProperty {
  blur:string,
  color:string,
  coordinates:{xAxis:string,yAxis:string}
}
export interface VariableNode {
  name: string;
  value: any;
  valueType: string;
  children?: VariableNode[];
}
