import { Directive, ElementRef, Injector, Input, Renderer2 } from '@angular/core';
import { GeneralEvents } from '../provider/data/generalEvents';
import { ServiceService } from '../provider/service.service';
import { MatDialog } from '@angular/material/dialog';
import { FieldConfig } from '../angularMaterial/field.interface';
import { EventsCodeGeneratorService } from '../provider/code-generator/events-code-generator.service';

@Directive({
  selector: '[eventBinder]'
})
export class EventBinderDirective extends GeneralEvents {

  @Input() eventBinderField: {
    widget: FieldConfig,
    tag: string,
    subtype: string,
    excludedEvents: string[]
  }
  eventList: { actualEventName: string, fieldKey: string }[] = [];

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    public service: ServiceService,
    public dialog: MatDialog,
    public injector: Injector,
    private eventsCodeGeneratorService: EventsCodeGeneratorService
  ) {
    super(service, dialog, injector);
  }

  ngOnInit() {
    let listOfEvents: FieldConfig[] = this.eventsCodeGeneratorService.getAllEventProps(this.eventBinderField?.widget, this.eventBinderField?.subtype, this.eventBinderField?.tag);
    this.getEventsObj(listOfEvents);
    if (this.eventList?.length > 0) {
      for (const widgetEvent of this.eventList) {
        this.renderer.listen(this.el.nativeElement, widgetEvent?.actualEventName, (event) => {
          this.getEventCB(this.eventBinderField?.widget, widgetEvent.fieldKey, event);
        });
      }
    }
  }

  addEventOrNot(eventName: string): boolean {
    return (!this.eventBinderField?.widget?.from || (this.eventBinderField?.widget?.from === '') || !(!this.eventBinderField?.widget?.from || this.eventBinderField?.widget?.from === '') && !this.eventBinderField?.excludedEvents?.includes(eventName));
  }

  getEventsObj(listOfEvents: FieldConfig[]) {
    listOfEvents?.forEach(event => {
      let eventName: string = this.getEventNameFromMap(this.eventsCodeGeneratorService.eventsMarkupMapping[event?.name]);
      if (this.addEventOrNot(eventName)) {
        this.eventList.push({
          actualEventName: eventName,
          fieldKey: event.changeableKey
        })
      }
    })
  }

  getEventNameFromMap(eventName: string) {
    return eventName?.replace('(', '').replace(')', '').trim();
  }

}
