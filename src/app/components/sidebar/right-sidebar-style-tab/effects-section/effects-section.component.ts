import { NONE_TYPE } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-effects-section',
  templateUrl: './effects-section.component.html',
  styleUrls: ['./effects-section.component.scss']
})
export class EffectsSectionComponent implements OnInit {
  public section;
  public styleOutput;
  public type = "effects";
  public values;
  public boxShadow: [];
  public transform: [];
  public transition: [];
  public filter: [];
  subscriptions: Subscription[] = [];
  public backdropFilter: [];
  effects = new UntypedFormGroup({
    blending: new UntypedFormControl(''),
    opacity: new UntypedFormControl(''),
    styles: new UntypedFormControl(''),
    shadows: new UntypedFormControl(''),
    transforms: new UntypedFormControl(''),
    transitions: new UntypedFormControl(''),
    filters: new UntypedFormControl(''),
    backdropFilters: new UntypedFormControl(''),
    cursorControl: new UntypedFormControl(''),
  });
  effectsProps = {
    blending: '',
    opacity: '',
    outlineStyle: '',
    outlineWidth: '',
    outlineOffset: '',
    outlineColor: '',
    boxShadow: '',
    transition: '',
    filter: '',
    backdropFilter: '',
    cursor: '',
    transform: '',
    spDistance: '',
    backface: '',
    transformOrigin: '',
    perspectiveOrigin: '',
    perspective: ''
  }

  constructor() { }

  ngOnInit(): void {
    this.subscriptions.push(this.effects.get("blending").valueChanges.subscribe(val => {
      this.effectsProps.blending = val;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("opacity").valueChanges.subscribe(val => {
      this.effectsProps.opacity = val;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("styles").valueChanges.subscribe(val => {
      this.effectsProps.outlineStyle = val.outline;
      this.effectsProps.outlineWidth = val.width;
      this.effectsProps.outlineOffset = val.offset;
      this.effectsProps.outlineColor = val.color;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("shadows").valueChanges.subscribe(val => {
      this.effectsProps.boxShadow = val;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("transitions").valueChanges.subscribe(val => {
      this.effectsProps.transition = val;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("filters").valueChanges.subscribe(val => {
      this.effectsProps.filter = val;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("backdropFilters").valueChanges.subscribe(val => {
      this.effectsProps.backdropFilter = val;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("cursorControl").valueChanges.subscribe(val => {
      this.effectsProps.cursor = val;
      this.styleOutput.emit(this.effectsProps);
    }));
    this.subscriptions.push(this.effects.get("transforms").valueChanges.subscribe(val => {
      this.effectsProps.transform = val.properties;
      this.effectsProps.spDistance = val.settings?.distance;
      this.effectsProps.transformOrigin = val.settings?.coordinate?.objectPosition;
      this.effectsProps.perspectiveOrigin = val.settings?.childPerspective?.cpCoordinate?.objectPosition;
      this.effectsProps.perspective = val.settings?.childPerspective?.cpDistance;
      this.effectsProps.backface = val.settings?.backface;
      this.styleOutput.emit(this.effectsProps);
    }));
  }
  setField(section) {
    this.section = section;
    this.values = section?.values;
    this.setValues(this.values);
  }
  setDefaultValues(props) {
    this.effectsProps.blending = props.blending;
    this.effectsProps.opacity = props.opacity;
    this.effectsProps.outlineStyle = props.outlineStyle;
    this.effectsProps.outlineWidth = props.outlineWidth;
    this.effectsProps.outlineOffset = props.outlineOffset;
    this.effectsProps.outlineColor = props.outlineColor;
    this.effectsProps.boxShadow = props.boxShadow;
    this.effectsProps.transition = props.transition;
    this.effectsProps.filter = props.filter;
    this.effectsProps.backdropFilter = props.backdropFilter;
    this.effectsProps.cursor = props.cursor;
    this.effectsProps.transform = props.transform;
    this.effectsProps.spDistance = props.spDistance
    this.effectsProps.transformOrigin = props.transformOrigin;
    this.effectsProps.perspectiveOrigin = props.perspectiveOrigin;
    this.effectsProps.perspective = props.perspective;
    this.effectsProps.backface = props.backface;
  }
  setValues(props) {
    this.setDefaultValues(props);
    this.boxShadow = props['boxShadow'] ? props['boxShadow'] : [];
    this.transform = props['transform'] ? props['transform'] : [];
    this.transition = props['transition'] ? props['transition'] : [];
    this.filter = props['filter'] ? props['filter'] : [];
    this.backdropFilter = props['backdropFilter'] ? props['backdropFilter'] : [];
    let outlineProp = this.section.properties.outline.values;
    this.effects.patchValue({
      cursorControl: props['cursor'] ? props['cursor'] : '',
      blending: props['blending'] ? props['blending'] : 'normal',
      opacity: props['opacity'] ? props['opacity'] : '',
      styles: {
        outline: outlineProp.outlineStyle ? outlineProp.outlineStyle : 'clear',
        width: outlineProp.outlineWidth ? outlineProp.outlineWidth : '3px',
        offset: outlineProp.outlineOffset ? outlineProp.outlineOffset : '0px',
        color: outlineProp.outlineColor ? outlineProp.outlineColor : 'black'
      },
      shadows: {
        type: 'Outer',
        angle: '135deg',
        distance: '1px',
        blur: '3px',
        size: '0px',
        color: 'black'
      },
      transforms: {
        properties: {
          type: 'move',
          axis: {
            xAxis: '0px',
            yAxis: '0px',
            zAxis: '0px'
          },
          svgIcon: 'moveIcon'
        },
        settings: {
          backface: '',
          childPerspective: {
            cpCoordinate: {
              objectPosition: ''
            },
            cpDistance: ''
          },
          coordinate: {
            objectPosition: ''
          },
          distance: ''
        }
      }
    });
  }
  onDestroy() {
    this.subscriptions.forEach(sub => {
      if (sub.unsubscribe) {
        sub.unsubscribe();
      }
    })
  }
}
