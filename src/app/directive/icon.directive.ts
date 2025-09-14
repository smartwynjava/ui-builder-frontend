import { AfterViewInit, Component, ComponentFactoryResolver, Directive, ElementRef, EmbeddedViewRef, Input, Renderer2, ViewContainerRef } from '@angular/core';
@Component({
  selector: 'app-iconc1',
  template: `&nbsp;<div class="business-icon-position" *ngIf="enterprise">(e)</div>`,
})
export class IconComponent1 {
  enterprise: boolean = false;
}
@Directive({
  selector: '[appIcon]',
})
export class IconDirective implements AfterViewInit {
  @Input('appIcon') enterprise: boolean;
  constructor(
      private el: ElementRef,
      public viewContainerRef: ViewContainerRef,
      private componentFactoryResolver: ComponentFactoryResolver,
      private renderer: Renderer2,
  ) {

  }

  ngAfterViewInit(): void {
    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(IconComponent1);
    const viewContainerRef = this.viewContainerRef;
    const componentRef = viewContainerRef.createComponent<IconComponent1>(componentFactory);
    componentRef.instance.enterprise = this.enterprise;
    componentRef.changeDetectorRef.detectChanges();
    let htmlElement = (componentRef.hostView as EmbeddedViewRef<any>).rootNodes[0] as HTMLElement;
    if(this.renderer.parentNode(this.el.nativeElement)==null){
    }
    if(htmlElement && this.el.nativeElement)
    this.renderer?.appendChild(this.renderer.parentNode(this.el.nativeElement), htmlElement);
}
}
