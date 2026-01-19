# 🎯 Angular Interview Playground

> **Angular 16 Interview Preparation Project**  
> Minimal, focused examples for each concept - ready to explain in interviews!

---

## 📁 Project Structure

```
src/app/topics/
├── angular/          # Angular Core Concepts
├── rxjs/             # RxJS Concepts
├── ngrx/             # NgRx State Management
└── javascript/       # JavaScript Fundamentals
```

---

## 🅰️ Angular Core Topics

| # | Topic | Folder | Component | Key Interview Points |
|---|-------|--------|-----------|---------------------|
| 1 | **Component** | `01-component/` | `ComponentDemoComponent` | Lifecycle hooks, @Component decorator, ViewEncapsulation |
| 2 | **Directive** | `02-directive/` | `DirectiveDemoComponent` | Structural vs Attribute, *ngIf/*ngFor, custom directives |
| 3 | **Pipe** | `03-pipe/` | `PipeDemoComponent` | Pure vs Impure pipes, async pipe, custom pipes |
| 4 | **Data Binding** | `04-data-binding/` | `DataBindingDemoComponent` | Interpolation, Property, Event, Two-way binding |
| 5 | **Parent-Child** | `05-parent-child/` | `ParentChildDemoComponent` | @Input(), @Output(), EventEmitter |
| 6 | **Shared Service** | `06-shared-service/` | `SharedServiceDemoComponent` | BehaviorSubject, component communication |
| 7 | **Service & DI** | `07-service/` | `ServiceDemoComponent` | @Injectable, providedIn, DI tokens |
| 8 | **Content Projection** | `08-content-projection/` | `ContentProjectionDemoComponent` | ng-content, ng-template, ng-container |
| 9 | **Dynamic Forms** | `09-dynamic-forms/` | `DynamicFormsDemoComponent` | FormArray, dynamic controls |
| 10 | **Forms** | `10-forms/` | `FormsDemoComponent` | Template-driven vs Reactive, FormBuilder, FormGroup |
| 11 | **Interceptors** | `11-interceptors/` | `InterceptorsDemoComponent` | HTTP middleware, auth headers, error handling |
| 12 | **Routing & Guards** | `12-routing-guards/` | `RoutingGuardsDemoComponent` | CanActivate, CanDeactivate, lazy loading |
| 13 | **Renderer2 & Host** | `13-renderer-host/` | `RendererHostDemoComponent` | @HostListener, @HostBinding, Renderer2 |
| 14 | **Signals** | `14-signals/` | `SignalsDemoComponent` | signal(), computed(), effect() |
| 15 | **Optimization** | `15-optimization/` | `OptimizationDemoComponent` | OnPush, trackBy, lazy loading |
| 16 | **Memory Leaks** | `16-memory-leak/` | `MemoryLeakDemoComponent` | takeUntil, async pipe, unsubscribe |

---

## 🔄 RxJS Topics

| # | Topic | Folder | Component | Key Interview Points |
|---|-------|--------|-----------|---------------------|
| 1 | **RxJS Basics** | `01-basics/` | `RxjsBasicsComponent` | Observable, Observer, Subscription |
| 2 | **Observable vs Promise** | `02-observable-vs-promise/` | `ObservableVsPromiseComponent` | Multiple values, lazy, cancelable |
| 3 | **Subject vs BehaviorSubject** | `03-subject-vs-behavior/` | `SubjectVsBehaviorComponent` | Initial value, late subscribers |
| 4 | **Observable vs Subject** | `04-observable-vs-subject/` | `ObservableVsSubjectComponent` | Unicast vs Multicast, hot vs cold |
| 5 | **RxJS Operators** | `05-operators/` | `RxjsOperatorsComponent` | map, filter, switchMap, mergeMap, catchError |

---

## 🏪 NgRx Topics

| # | Topic | Folder | Component | Key Interview Points |
|---|-------|--------|-----------|---------------------|
| 1 | **NgRx Basics** | `01-basics/` | `NgrxBasicsComponent` | Store, Actions, Reducers, Selectors, Effects |

---

## 📜 JavaScript Topics

| # | Topic | Folder | Component | Key Interview Points |
|---|-------|--------|-----------|---------------------|
| 1 | **Promise** | `01-promise/` | `PromiseDemoComponent` | States, Promise.all/race/allSettled, async/await |
| 2 | **Scope** | `02-scope/` | `ScopeDemoComponent` | Global, Function, Block, Lexical scope |
| 3 | **Closure** | `03-closure/` | `ClosureDemoComponent` | Lexical environment, private variables |
| 4 | **Prototype** | `04-prototype/` | `PrototypeDemoComponent` | Prototype chain, inheritance |
| 5 | **Timers** | `05-timers/` | `TimersDemoComponent` | setTimeout, setInterval, Event Loop |
| 6 | **Callback Hell** | `06-callback-hell/` | `CallbackHellDemoComponent` | Pyramid of doom, solutions |
| 7 | **IIFE** | `07-iife/` | `IifeDemoComponent` | Immediately Invoked Function Expression |
| 8 | **Array Methods** | `08-array-methods/` | `ArrayMethodsDemoComponent` | Destructuring, spread, slice vs splice |
| 9 | **Hoisting** | `09-hoisting/` | `HoistingDemoComponent` | var vs let/const, TDZ |
| 10 | **map/filter/reduce** | `10-map-filter-reduce/` | `MapFilterReduceDemoComponent` | Array transformation methods |
| 11 | **Web Storage** | `11-storage/` | `StorageDemoComponent` | localStorage vs sessionStorage vs cookies |

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Navigate to
http://localhost:4200
```

---

## 💡 Interview Quick Reference

### Angular Lifecycle Hooks (Order)
```
constructor → ngOnChanges → ngOnInit → ngDoCheck → 
ngAfterContentInit → ngAfterContentChecked → 
ngAfterViewInit → ngAfterViewChecked → ngOnDestroy
```

### Change Detection Strategies
- **Default**: Checks entire component tree
- **OnPush**: Only checks when @Input changes or event occurs

### RxJS Operators Cheat Sheet
| Operator | Use Case |
|----------|----------|
| `switchMap` | Cancel previous (search autocomplete) |
| `mergeMap` | Run in parallel (all requests matter) |
| `concatMap` | Run sequentially (order matters) |
| `debounceTime` | Wait before emitting (search input) |
| `distinctUntilChanged` | Only emit if changed |
| `takeUntil` | Auto-unsubscribe pattern |

### JavaScript Scope
| Declaration | Scope | Hoisting |
|-------------|-------|----------|
| `var` | Function | Yes (undefined) |
| `let` | Block | Yes (TDZ) |
| `const` | Block | Yes (TDZ) |

---

## 📚 Study Tips

1. **Understand the WHY** - Know why each pattern exists
2. **Code examples** - Be ready to write code on whiteboard
3. **Trade-offs** - Know when to use what
4. **Real scenarios** - Relate to real-world applications
5. **Debug scenarios** - Explain how you'd debug common issues

---

## 🎯 Common Interview Questions by Topic

### Angular
- What's the difference between constructor and ngOnInit?
- How does change detection work?
- Template-driven vs Reactive forms?
- How do you prevent memory leaks?

### RxJS
- Observable vs Promise?
- Subject vs BehaviorSubject?
- When to use switchMap vs mergeMap?
- What is the async pipe?

### JavaScript
- What is closure?
- Explain event loop
- var vs let vs const?
- What is hoisting?

---

**Good luck with your interview! 🍀**

