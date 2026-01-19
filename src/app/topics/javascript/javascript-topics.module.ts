import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { PromiseDemoComponent } from './01-promise/promise-demo.component';
import { ScopeDemoComponent } from './02-scope/scope-demo.component';
import { ClosureDemoComponent } from './03-closure/closure-demo.component';
import { PrototypeDemoComponent } from './04-prototype/prototype-demo.component';
import { TimersDemoComponent } from './05-timers/timers-demo.component';
import { CallbackHellDemoComponent } from './06-callback-hell/callback-hell-demo.component';
import { IifeDemoComponent } from './07-iife/iife-demo.component';
import { ArrayMethodsDemoComponent } from './08-array-methods/array-methods-demo.component';
import { HoistingDemoComponent } from './09-hoisting/hoisting-demo.component';
import { MapFilterReduceDemoComponent } from './10-map-filter-reduce/map-filter-reduce-demo.component';
import { StorageDemoComponent } from './11-storage/storage-demo.component';

const routes: Routes = [
  { path: 'promise', component: PromiseDemoComponent },
  { path: 'scope', component: ScopeDemoComponent },
  { path: 'closure', component: ClosureDemoComponent },
  { path: 'prototype', component: PrototypeDemoComponent },
  { path: 'timers', component: TimersDemoComponent },
  { path: 'callback-hell', component: CallbackHellDemoComponent },
  { path: 'iife', component: IifeDemoComponent },
  { path: 'array-methods', component: ArrayMethodsDemoComponent },
  { path: 'hoisting', component: HoistingDemoComponent },
  { path: 'map-filter-reduce', component: MapFilterReduceDemoComponent },
  { path: 'storage', component: StorageDemoComponent }
];

@NgModule({
  declarations: [
    PromiseDemoComponent,
    ScopeDemoComponent,
    ClosureDemoComponent,
    PrototypeDemoComponent,
    TimersDemoComponent,
    CallbackHellDemoComponent,
    IifeDemoComponent,
    ArrayMethodsDemoComponent,
    HoistingDemoComponent,
    MapFilterReduceDemoComponent,
    StorageDemoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class JavascriptTopicsModule { }

