import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalStylesOverlayPanelService {

  replacements = [
    { search: ".custom-global-css .bottomSheet-panelClass-", replace: ".bottomSheet-panelClass-" },
    { search: ".custom-global-css .dialog-", replace: ".dialog-" },
    { search: ".custom-global-css .snackbar-panelClass-", replace: ".snackbar-panelClass-" },
  ];
  constructor() { }



  globalCssClassIsPresent(text: string, searchString: string): boolean {
    return (text && searchString) ? text.includes(searchString) : false;
  }

  removeClass(text: string, searchString: string, replacementString: string): string {
    if (this.globalCssClassIsPresent(text, searchString)) {
      const updatedText = text.split(searchString).join(replacementString);
      return updatedText;
    }
    return text;
  }

  removeCssTagFromOverlayComponents(text: string) {
    if (!text) {
      return text;
    }
    this.replacements.forEach(({ search, replace }) => {
      if (this.globalCssClassIsPresent(text, search)) {
        text = this.removeClass(text, search, replace);
      }
    });
    return text;
  }

  addFocusStateForOverlayComponents(text: string): string {
    if (!text) {
      return text;
    }
    const patterns = [
      /\.bottomSheet-panelClass-(\S+) \.mat-bottom-sheet-container/,
      /\.dialog-panelClass-(\S+) \.mat-dialog-container/,
    ];

    for (const pattern of patterns) {
      const widgetIdMatches = text.match(pattern);

      if (widgetIdMatches) {
        for (const widgetIdMatch of widgetIdMatches) {
          const widgetId = widgetIdMatch.match(/\S+/); // Extract the widget Id

          if (widgetId) {
            const modifiedCss = text.replace(
              new RegExp(`\\${widgetIdMatch}`, 'g'),
              `$& , $&:focus`
            );

            return modifiedCss;
          }
        }
      }
    }

    return text;
  }
}
