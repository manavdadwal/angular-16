import { Component, computed, effect, signal } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: ANGULAR SIGNALS (Angular 16+)                              ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT ARE SIGNALS?                                                           ║
 * ║  - New reactive primitive in Angular 16                                      ║
 * ║  - Wrapper around value that notifies when it changes                        ║
 * ║  - Alternative to Zone.js change detection                                   ║
 * ║  - More granular reactivity (fine-grained updates)                           ║
 * ║                                                                              ║
 * ║  TYPES:                                                                      ║
 * ║  1. signal() - Writable signal, create and update values                     ║
 * ║  2. computed() - Derived signal, auto-updates when dependencies change       ║
 * ║  3. effect() - Side effect that runs when signals change                     ║
 * ║                                                                              ║
 * ║  WHY SIGNALS?                                                                ║
 * ║  - Better performance (no Zone.js overhead)                                  ║
 * ║  - Explicit dependencies (easier to reason about)                            ║
 * ║  - Works with or without Zone.js                                             ║
 * ║  - Foundation for future Angular improvements                                ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-signals-demo',
  template: `
    <div class="demo-container">
      <h1>📡 Angular Signals</h1>
      <span class="tag angular">Angular 16+</span>
      
      <section class="concept-card">
        <h2>1. signal() - Writable Signal</h2>
        <p>Basic reactive value wrapper</p>
        
        <div class="example-box">
          <p>Count: <strong>{{ count() }}</strong></p>
          <div class="button-group">
            <button (click)="increment()">Increment</button>
            <button (click)="decrement()">Decrement</button>
            <button (click)="reset()">Reset</button>
          </div>
          
          <div class="code-snippet">
            <code>// Create signal</code>
            <code>count = signal(0);</code>
            <code>// Read value</code>
            <code>count()</code>
            <code>// Update value</code>
            <code>count.set(5);</code>
            <code>count.update(v => v + 1);</code>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>2. computed() - Derived Signal</h2>
        <p>Automatically updates when dependencies change</p>
        
        <div class="example-box">
          <p>Count: {{ count() }}</p>
          <p>Doubled: <strong>{{ doubled() }}</strong></p>
          <p>Message: <strong>{{ message() }}</strong></p>
          
          <div class="code-snippet">
            <code>// Computed signal - auto-tracks dependencies</code>
            <code>doubled = computed(() => this.count() * 2);</code>
            <code>message = computed(() => </code>
            <code>  this.count() > 5 ? 'High' : 'Low'</code>
            <code>);</code>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>3. effect() - Side Effects</h2>
        <p>Runs when tracked signals change (like useEffect in React)</p>
        
        <div class="example-box">
          <p>Effect log count: <strong>{{ effectCount() }}</strong></p>
          <p class="info">Check console for effect logs</p>
          
          <div class="code-snippet">
            <code>// Effect runs when count changes</code>
            <code>effect(() => {{ '{' }}</code>
            <code>  console.log('Count changed:', this.count());</code>
            <code>{{ '}' }});</code>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Signals vs RxJS</h2>
        <table class="comparison-table">
          <tr>
            <th></th>
            <th>Signals</th>
            <th>RxJS (Observables)</th>
          </tr>
          <tr>
            <td>Type</td>
            <td>Synchronous</td>
            <td>Asynchronous</td>
          </tr>
          <tr>
            <td>Value</td>
            <td>Always has current value</td>
            <td>May not have value</td>
          </tr>
          <tr>
            <td>Subscription</td>
            <td>Auto-tracked</td>
            <td>Manual subscribe/unsubscribe</td>
          </tr>
          <tr>
            <td>Use case</td>
            <td>UI state</td>
            <td>Events, HTTP, complex streams</td>
          </tr>
        </table>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Signals are synchronous - always have a current value</li>
          <li>computed() is memoized - only recalculates when dependencies change</li>
          <li>effect() runs in injection context - use in constructor or with injector</li>
          <li>Signals work alongside RxJS - use toSignal() and toObservable() to convert</li>
          <li>No subscription management needed - cleaner than manual Observable subscriptions</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 800px; }
    h1 { margin-bottom: 0.5rem; }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .button-group {
      display: flex;
      gap: 0.5rem;
      margin: 1rem 0;
    }
    button {
      background: var(--accent-blue);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
    }
    .code-snippet {
      background: var(--bg-primary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .code-snippet code {
      display: block;
      font-size: 0.8rem;
      margin: 0.25rem 0;
    }
    .info { color: var(--text-secondary); font-size: 0.875rem; }
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    .comparison-table th, .comparison-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .comparison-table th { background: var(--bg-secondary); }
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
export class SignalsDemoComponent {
  // 1. Writable Signal
  count = signal(0);
  effectCount = signal(0);

  // 2. Computed Signal - derived from count
  doubled = computed(() => this.count() * 2);
  message = computed(() => this.count() > 5 ? 'Count is HIGH!' : 'Count is low');

  constructor() {
    // 3. Effect - side effect when signal changes
    effect(() => {
      console.log('📡 Signal effect: Count is now', this.count());
      // Note: This runs in injection context
      // Update effect count (but be careful with signal updates in effects)
    });
  }

  increment(): void {
    // Update using update() for derived values
    this.count.update(value => value + 1);
    this.effectCount.update(v => v + 1);
  }

  decrement(): void {
    this.count.update(value => value - 1);
    this.effectCount.update(v => v + 1);
  }

  reset(): void {
    // Update using set() for direct values
    this.count.set(0);
    this.effectCount.update(v => v + 1);
  }
}

