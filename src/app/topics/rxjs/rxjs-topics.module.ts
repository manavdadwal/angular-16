import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';

import { RxjsBasicsComponent } from './01-basics/rxjs-basics.component';
import { ObservableVsPromiseComponent } from './02-observable-vs-promise/observable-vs-promise.component';
import { SubjectVsBehaviorComponent } from './03-subject-vs-behavior/subject-vs-behavior.component';
import { ObservableVsSubjectComponent } from './04-observable-vs-subject/observable-vs-subject.component';
import { RxjsOperatorsComponent } from './05-operators/rxjs-operators.component';

const routes: Routes = [
  { path: 'basics', component: RxjsBasicsComponent },
  { path: 'observable-vs-promise', component: ObservableVsPromiseComponent },
  { path: 'subject-vs-behavior', component: SubjectVsBehaviorComponent },
  { path: 'observable-vs-subject', component: ObservableVsSubjectComponent },
  { path: 'operators', component: RxjsOperatorsComponent }
];

@NgModule({
  declarations: [
    RxjsBasicsComponent,
    ObservableVsPromiseComponent,
    SubjectVsBehaviorComponent,
    ObservableVsSubjectComponent,
    RxjsOperatorsComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild(routes)
  ]
})
export class RxjsTopicsModule { }

