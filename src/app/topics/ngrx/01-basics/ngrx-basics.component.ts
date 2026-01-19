import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: NGRX - STATE MANAGEMENT                                    ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS NGRX?                                                               ║
 * ║  - State management library for Angular                                      ║
 * ║  - Based on Redux pattern                                                    ║
 * ║  - Uses RxJS for reactive state                                              ║
 * ║  - Single source of truth (Store)                                            ║
 * ║                                                                              ║
 * ║  CORE CONCEPTS:                                                              ║
 * ║                                                                              ║
 * ║  1. STORE - Single immutable state tree                                      ║
 * ║  2. ACTIONS - Events that describe state changes                             ║
 * ║  3. REDUCERS - Pure functions that handle actions                            ║
 * ║  4. SELECTORS - Functions to query state                                     ║
 * ║  5. EFFECTS - Side effects (API calls, etc.)                                 ║
 * ║                                                                              ║
 * ║  DATA FLOW:                                                                  ║
 * ║  Component → dispatch(Action) → Reducer → Store → select() → Component      ║
 * ║                                      ↓                                       ║
 * ║                                   Effects (side effects)                     ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-ngrx-basics',
  template: `
    <div class="demo-container">
      <h1>🏪 NgRx State Management</h1>
      <span class="tag ngrx">NgRx</span>
      
      <section class="concept-card">
        <h2>What is NgRx?</h2>
        <p>NgRx is a reactive state management library for Angular, inspired by Redux. 
           It provides a single source of truth for application state.</p>
        
        <div class="benefits">
          <div class="benefit">
            <span>🎯</span>
            <p>Single source of truth</p>
          </div>
          <div class="benefit">
            <span>🔄</span>
            <p>Predictable state changes</p>
          </div>
          <div class="benefit">
            <span>🔍</span>
            <p>Easy debugging (Redux DevTools)</p>
          </div>
          <div class="benefit">
            <span>📦</span>
            <p>Immutable state</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Core Concepts</h2>
        
        <div class="concepts-flow">
          <div class="flow-item">
            <h4>1. Store</h4>
            <p>Single immutable state tree</p>
          </div>
          <div class="flow-arrow">→</div>
          <div class="flow-item">
            <h4>2. Actions</h4>
            <p>Events describing what happened</p>
          </div>
          <div class="flow-arrow">→</div>
          <div class="flow-item">
            <h4>3. Reducers</h4>
            <p>Pure functions handling actions</p>
          </div>
          <div class="flow-arrow">→</div>
          <div class="flow-item">
            <h4>4. Selectors</h4>
            <p>Query/select state slices</p>
          </div>
        </div>
        
        <div class="effect-flow">
          <h4>5. Effects</h4>
          <p>Handle side effects (API calls, navigation)</p>
        </div>
      </section>

      <section class="concept-card code-section">
        <h2>1. Actions</h2>
        <pre><code>// counter.actions.ts
import {{ '{' }} createAction, props {{ '}' }} from '@ngrx/store';

export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');
export const set = createAction(
  '[Counter] Set',
  props&lt;{{ '{' }} value: number {{ '}' }}&gt;()
);</code></pre>
      </section>

      <section class="concept-card code-section">
        <h2>2. Reducer</h2>
        <pre><code>// counter.reducer.ts
import {{ '{' }} createReducer, on {{ '}' }} from '@ngrx/store';
import * as CounterActions from './counter.actions';

export interface CounterState {{ '{' }}
  count: number;
{{ '}' }}

export const initialState: CounterState = {{ '{' }}
  count: 0
{{ '}' }};

export const counterReducer = createReducer(
  initialState,
  on(CounterActions.increment, state => ({{ '{' }}
    ...state,
    count: state.count + 1
  {{ '}' }})),
  on(CounterActions.decrement, state => ({{ '{' }}
    ...state,
    count: state.count - 1
  {{ '}' }})),
  on(CounterActions.reset, state => ({{ '{' }}
    ...state,
    count: 0
  {{ '}' }})),
  on(CounterActions.set, (state, {{ '{' }} value {{ '}' }}) => ({{ '{' }}
    ...state,
    count: value
  {{ '}' }}))
);</code></pre>
      </section>

      <section class="concept-card code-section">
        <h2>3. Selectors</h2>
        <pre><code>// counter.selectors.ts
import {{ '{' }} createSelector, createFeatureSelector {{ '}' }} from '@ngrx/store';
import {{ '{' }} CounterState {{ '}' }} from './counter.reducer';

export const selectCounterState = 
  createFeatureSelector&lt;CounterState&gt;('counter');

export const selectCount = createSelector(
  selectCounterState,
  (state) => state.count
);

export const selectDoubleCount = createSelector(
  selectCount,
  (count) => count * 2
);</code></pre>
      </section>

      <section class="concept-card code-section">
        <h2>4. Effects (Side Effects)</h2>
        <pre><code>// counter.effects.ts
import {{ '{' }} Injectable {{ '}' }} from '@angular/core';
import {{ '{' }} Actions, createEffect, ofType {{ '}' }} from '@ngrx/effects';
import {{ '{' }} map, mergeMap, catchError {{ '}' }} from 'rxjs/operators';

@Injectable()
export class CounterEffects {{ '{' }}
  
  loadCount$ = createEffect(() =>
    this.actions$.pipe(
      ofType('[Counter] Load'),
      mergeMap(() => this.api.getCount().pipe(
        map(count => CounterActions.set({{ '{' }} value: count {{ '}' }})),
        catchError(() => of(CounterActions.loadFailed()))
      ))
    )
  );

  constructor(
    private actions$: Actions,
    private api: ApiService
  ) {{ '{' }}{{ '}' }}
{{ '}' }}</code></pre>
      </section>

      <section class="concept-card code-section">
        <h2>5. Component Usage</h2>
        <pre><code>// counter.component.ts
@Component({{ '{' }}...{{ '}' }})
export class CounterComponent {{ '{' }}
  count$ = this.store.select(selectCount);
  
  constructor(private store: Store) {{ '{' }}{{ '}' }}
  
  increment() {{ '{' }}
    this.store.dispatch(CounterActions.increment());
  {{ '}' }}
  
  decrement() {{ '{' }}
    this.store.dispatch(CounterActions.decrement());
  {{ '}' }}
{{ '}' }}

// Template
// &lt;p&gt;Count: {{ '{{' }} count$ | async {{ '}}' }}&lt;/p&gt;
// &lt;button (click)="increment()"&gt;+&lt;/button&gt;</code></pre>
      </section>

      <section class="concept-card">
        <h2>When to Use NgRx?</h2>
        <table class="usage-table">
          <tr>
            <th>✅ Use NgRx When:</th>
            <th>❌ Skip NgRx When:</th>
          </tr>
          <tr>
            <td>Complex state shared across components</td>
            <td>Simple app with minimal state</td>
          </tr>
          <tr>
            <td>Need for undo/redo functionality</td>
            <td>State mostly component-local</td>
          </tr>
          <tr>
            <td>Complex async workflows</td>
            <td>Simple CRUD operations</td>
          </tr>
          <tr>
            <td>Need time-travel debugging</td>
            <td>Small team, quick prototyping</td>
          </tr>
        </table>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Actions are like events - describe WHAT happened, not HOW</li>
          <li>Reducers must be PURE functions - no side effects!</li>
          <li>Use Effects for API calls, not reducers</li>
          <li>Selectors are memoized - performance optimization</li>
          <li>State is immutable - always return new object</li>
          <li>Know alternatives: NGXS, Akita, simple services with BehaviorSubject</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 900px; }
    h1 { margin-bottom: 0.5rem; }
    .tag.ngrx { background: var(--accent-blue); }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .benefits {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .benefit {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      text-align: center;
    }
    .benefit span { font-size: 1.5rem; }
    .benefit p { margin-top: 0.5rem; font-size: 0.875rem; }
    .concepts-flow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 1rem;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .flow-item {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      text-align: center;
      flex: 1;
      min-width: 120px;
    }
    .flow-item h4 { color: var(--accent-green); margin-bottom: 0.5rem; }
    .flow-item p { font-size: 0.75rem; color: var(--text-secondary); }
    .flow-arrow { color: var(--accent-purple); font-size: 1.25rem; }
    .effect-flow {
      background: linear-gradient(135deg, var(--bg-secondary), rgba(163, 113, 247, 0.2));
      padding: 1rem;
      border-radius: 6px;
      text-align: center;
      margin-top: 1rem;
      border: 1px dashed var(--accent-purple);
    }
    .effect-flow h4 { color: var(--accent-purple); }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin-top: 0.5rem;
    }
    code { font-size: 0.75rem; font-family: 'JetBrains Mono', monospace; }
    .usage-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    .usage-table th, .usage-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .usage-table th { background: var(--bg-secondary); }
    .interview-tips {
      background: linear-gradient(135deg, var(--bg-card), var(--bg-secondary));
      border: 1px solid var(--accent-orange);
      border-radius: 8px;
      padding: 1.5rem;
    }
    .interview-tips h2 { color: var(--accent-orange); }
    li { margin-bottom: 0.5rem; }
  `]
})
export class NgrxBasicsComponent {}

