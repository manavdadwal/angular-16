import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Components
import { ComponentDemoComponent } from './01-component/component-demo.component';
import { DirectiveDemoComponent } from './02-directive/directive-demo.component';
import { PipeDemoComponent } from './03-pipe/pipe-demo.component';
import { DataBindingDemoComponent } from './04-data-binding/data-binding-demo.component';
import { ParentChildDemoComponent } from './05-parent-child/parent-child-demo.component';
import { SharedServiceDemoComponent } from './06-shared-service/shared-service-demo.component';
import { ServiceDemoComponent } from './07-service/service-demo.component';
import { ContentProjectionDemoComponent } from './08-content-projection/content-projection-demo.component';
import { DynamicFormsDemoComponent } from './09-dynamic-forms/dynamic-forms-demo.component';
import { FormsDemoComponent } from './10-forms/forms-demo.component';
import { InterceptorsDemoComponent } from './11-interceptors/interceptors-demo.component';
import { RoutingGuardsDemoComponent } from './12-routing-guards/routing-guards-demo.component';
import { RendererHostDemoComponent } from './13-renderer-host/renderer-host-demo.component';
import { SignalsDemoComponent } from './14-signals/signals-demo.component';
import { OptimizationDemoComponent } from './15-optimization/optimization-demo.component';
import { MemoryLeakDemoComponent } from './16-memory-leak/memory-leak-demo.component';

// Directives
import { HighlightDirective } from './02-directive/highlight.directive';
import { StructuralDemoDirective } from './02-directive/structural-demo.directive';

// Pipes
import { ReversePipe } from './03-pipe/reverse.pipe';
import { ExponentialPipe } from './03-pipe/exponential.pipe';

// Child Components for Parent-Child Demo
import { ChildInputComponent } from './05-parent-child/child-input.component';
import { ChildOutputComponent } from './05-parent-child/child-output.component';

// Content Projection Components
import { CardWrapperComponent } from './08-content-projection/card-wrapper.component';

const routes: Routes = [
  { path: 'component', component: ComponentDemoComponent },
  { path: 'directive', component: DirectiveDemoComponent },
  { path: 'pipe', component: PipeDemoComponent },
  { path: 'data-binding', component: DataBindingDemoComponent },
  { path: 'parent-child', component: ParentChildDemoComponent },
  { path: 'shared-service', component: SharedServiceDemoComponent },
  { path: 'service', component: ServiceDemoComponent },
  { path: 'content-projection', component: ContentProjectionDemoComponent },
  { path: 'dynamic-forms', component: DynamicFormsDemoComponent },
  { path: 'forms', component: FormsDemoComponent },
  { path: 'interceptors', component: InterceptorsDemoComponent },
  { path: 'routing-guards', component: RoutingGuardsDemoComponent },
  { path: 'renderer-host', component: RendererHostDemoComponent },
  { path: 'signals', component: SignalsDemoComponent },
  { path: 'optimization', component: OptimizationDemoComponent },
  { path: 'memory-leak', component: MemoryLeakDemoComponent }
];

@NgModule({
  declarations: [
    // Components
    ComponentDemoComponent,
    DirectiveDemoComponent,
    PipeDemoComponent,
    DataBindingDemoComponent,
    ParentChildDemoComponent,
    SharedServiceDemoComponent,
    ServiceDemoComponent,
    ContentProjectionDemoComponent,
    DynamicFormsDemoComponent,
    FormsDemoComponent,
    InterceptorsDemoComponent,
    RoutingGuardsDemoComponent,
    RendererHostDemoComponent,
    SignalsDemoComponent,
    OptimizationDemoComponent,
    MemoryLeakDemoComponent,
    // Child Components
    ChildInputComponent,
    ChildOutputComponent,
    CardWrapperComponent,
    // Directives
    HighlightDirective,
    StructuralDemoDirective,
    // Pipes
    ReversePipe,
    ExponentialPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forChild(routes)
  ]
})
export class AngularTopicsModule { }

