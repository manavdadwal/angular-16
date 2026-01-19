import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/angular/component', pathMatch: 'full' },
  
  // Angular Core - Lazy Loaded
  {
    path: 'angular',
    loadChildren: () => import('./topics/angular/angular-topics.module').then(m => m.AngularTopicsModule)
  },
  
  // RxJS - Lazy Loaded
  {
    path: 'rxjs',
    loadChildren: () => import('./topics/rxjs/rxjs-topics.module').then(m => m.RxjsTopicsModule)
  },
  
  // NgRx - Lazy Loaded
  {
    path: 'ngrx',
    loadChildren: () => import('./topics/ngrx/ngrx-topics.module').then(m => m.NgrxTopicsModule)
  },
  
  // JavaScript - Lazy Loaded
  {
    path: 'javascript',
    loadChildren: () => import('./topics/javascript/javascript-topics.module').then(m => m.JavascriptTopicsModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

