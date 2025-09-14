import { Component } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router'
import { ServiceService } from './provider/service.service';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'uiBuilder';
  url: any = '';

  constructor(
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer,
    private router: Router,
    private service: ServiceService
  ) {
    
    router.events.subscribe(e => {
      if (e instanceof NavigationEnd) {
        this.service.router.next(e.urlAfterRedirects);
        this.url = e.urlAfterRedirects.split("/")[2];
      }
      this.addSvgIconForStylePanel();
    });

  }
  addSvgIconForStylePanel() {
    let iconNames = ['paddingRight','paddingLeft','paddingBottom','paddingTop','marginLeft','marginRight','marginBottom','marginTop','bottom', 'left', 'right', 'top', 'full', 'bottomLeft',
      'bottomRight', 'topLeft', 'topRight', 'unlockSvg', 'lockSvg', 'flexShrink', 'flexGrow', 'noSrinkOrGrow', 'moreOptions',
      'alignSelfLeft', 'alignSelfCenter', 'alignSelfRight', 'alignSelfStretch', 'alignSelfBaseline', 'cursorSe', 'cursorSw',
      'cursorNe', 'cursorNw', 'cursorE', 'cursorS', 'cursorW', 'cursorN', 'cursorNs', 'cursorEw', 'cursorNwse', 'cursorNesw',
      'cursorRow', 'cursorCol', 'cursorZoomout', 'cursorZoomin', 'cursorMove', 'cursorCopy', 'cursorAlias', 'cursorGrabbing',
      'cursorGrab', 'cursorVtext', 'cursorText', 'cursorCrosshair', 'cursorCell', 'cursorMenu', 'cursorHelp', 'cursorProgress',
      'cursorWait', 'cursorNotAllowed', 'cursorPointer', 'cursorNone', 'cursorAuto', 'info', 'scaleUnlock', 'scaleLock',
      'colorEffectIcon', 'saturate', 'hueRotate', 'contrast', 'brightness', 'filterBlur', 'transitionIcon', 'moveIcon',
      'scaleIcon', 'rotateIcon', 'skewIcon', 'rotateZ', 'rotateY', 'rotateX', 'moveZ', 'moveY', 'moveX', 'bgVertical',
      'bgHorizontal', 'bgCenter', 'borderDotted', 'borderDashed', 'borderSolid', 'borderBottom', 'borderCenter', 'borderLeft',
      'borderRight', 'borderTop', 'radiusBottomRight', 'radiusBottomLeft', 'radiusTopRight', 'radiusTopLeft', 'dividerDotted',
      'dividerDashed', 'dividerSolid', 'lowercase', 'capWord', 'allCaps', 'overline', 'underline', 'strikeThrough', 'clearBoth',
      'clearRight', 'clearLeft', 'positionRight', 'positionLeft', 'positionSticky', 'positionFixed', 'positionAbsolute',
      'positionRelative', 'close', 'scroll', 'show', 'justifySpaceAround', 'justifySpaceBetween', 'justifyEnd', 'justifyCenter',
      'justifyStart', 'alignBaseline', 'alignStretch', 'alignEnd', 'alignCenter', 'alignStart', 'reverse', 'displayHide',
      'displayText', 'displayInline', 'displayBlock', 'displayFlex', 'displayGrid', 'bottom', 'left', 'right', 'top', 'full',
      'bottomLeft', 'bottomRight', 'topLeft', 'topRight', 'unlockSvg', 'lockSvg', 'XLSvg', 'LargeSvg', 'LargeSvg2', , 'MediumSvg',
      'DesktopViewPort'
    ];
    iconNames.forEach(icon => {
      this.matIconRegistry.addSvgIcon(icon, this.domSanitizer.bypassSecurityTrustResourceUrl(`../assets/svgIcons/${icon}.svg`));
    })
  }
}
