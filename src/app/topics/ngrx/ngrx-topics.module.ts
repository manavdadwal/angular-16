import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { NgrxBasicsComponent } from './01-basics/ngrx-basics.component';

const routes: Routes = [
  { path: 'basics', component: NgrxBasicsComponent }
];

@NgModule({
  declarations: [
    NgrxBasicsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class NgrxTopicsModule { }

