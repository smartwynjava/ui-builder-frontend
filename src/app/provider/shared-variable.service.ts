import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedVariableService {
  isWidgetIncludesAdvProperty = { 'card': true, 'matList': true };
  propertiesWithAdvancePanel = ['srcGroup', 'srcGroupImage', 'src', 'srcCardImage', 'srcAvatar', 'cardAvatar', "listItemImage", "srcListAvatar"];
  propertiesWithAssetSupport = ['source'];
  respectiveAdvanceProperty = {
    "srcGroup": "srcGroupImage",
    "srcGroupImage": "srcGroup",
    "src": "srcCardImage",
    "srcCardImage": "src",
    'srcAvatar': 'cardAvatar',
    'cardAvatar': 'srcAvatar',
    'listItemImage': 'srcListAvatar',
    'srcListAvatar': 'listItemImage',
  }
  constructor() { }
}
