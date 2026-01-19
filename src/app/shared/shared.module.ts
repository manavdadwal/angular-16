import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CodePlaygroundComponent } from './code-playground/code-playground.component';

@NgModule({
  declarations: [
    CodePlaygroundComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    CodePlaygroundComponent
  ]
})
export class SharedModule { }

