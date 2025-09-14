import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MentionModule } from "angular-cascadable-mentions";

import { MaterialModule } from "../shared/material.module";

import { ExpressionInputComponent } from "../shared/components/expression-input/expression-input.component";
import { AttchVariableModalComponent } from "../shared/components/attch-variable-modal/attch-variable-modal.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { FlexLayoutModule } from '@angular/flex-layout';
import { ResizableModule } from 'angular-resizable-element';
import { MonacoEditorModule } from '@materia-ui/ngx-monaco-editor';
import { NgxDnDModule } from '@swimlane/ngx-dnd';
import { NgCustomStyle } from './directives/ng-custom-styles';
import { AgGridModule } from "ag-grid-angular";
import { LoadComponentDirective } from "../directive/load-component.directive";
export const SHARED_IMPORTS = [
  MaterialModule,
  FormsModule,
  ReactiveFormsModule,
  MentionModule,
  FlexLayoutModule,
  ResizableModule,
  NgxDnDModule,
  MonacoEditorModule,
  AgGridModule,
];

@NgModule({
    imports: [CommonModule, ...SHARED_IMPORTS],
    declarations: [
        LoadComponentDirective,
        ExpressionInputComponent,
        AttchVariableModalComponent,
        NgCustomStyle
    ],
    exports: [
        ...SHARED_IMPORTS,
        LoadComponentDirective,
        ExpressionInputComponent,
        AttchVariableModalComponent,
        NgCustomStyle,
    ]
})
export class SharedModule {}
