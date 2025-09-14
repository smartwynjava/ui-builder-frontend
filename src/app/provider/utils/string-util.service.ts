import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class StringUtilService {

  removeBlankSpace(pageName) {
    return pageName.replace(/\s+/g, '').trim();
  }

  convertUtcDateStrToLocalDate(dateStr: string): Date {
    var date = new Date(dateStr);
    var userTimezoneOffset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - userTimezoneOffset);
  }
/**
 * 
 * @param sourceString main source string from which function will be extract required value.
 * @param searchString string need to search for inside the source string.
 * @description This function will extract the required value from the source string based on the search string
 * @returns will return the string lies before the search string.
 */
  getSubstringBeforeSearchString(sourceString: string, searchString: string): string {
    const modifiedSource = sourceString.replace(/[\s\n]+/g, '');
    const pattern = new RegExp(searchString.replace(/[\s\n]+/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    let match = pattern.exec(modifiedSource);
    if (match) {
      return modifiedSource.substring(0, match.index);
    }
    return '';
  }
}