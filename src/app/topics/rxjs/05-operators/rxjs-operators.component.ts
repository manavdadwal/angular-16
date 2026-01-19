import { Component, OnDestroy } from '@angular/core';
import { Subject, of, from, interval, Subscription } from 'rxjs';
import { 
  map, filter, take, tap, 
  debounceTime, distinctUntilChanged,
  switchMap, mergeMap, concatMap,
  catchError, retry
} from 'rxjs/operators';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: RXJS OPERATORS                                             ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT ARE OPERATORS?                                                         ║
 * ║  - Pure functions that transform observable data                             ║
 * ║  - Used with pipe() method                                                   ║
 * ║  - Chainable: obs$.pipe(op1, op2, op3)                                       ║
 * ║                                                                              ║
 * ║  CATEGORIES:                                                                 ║
 * ║                                                                              ║
 * ║  CREATION: of, from, interval, timer, fromEvent                              ║
 * ║  TRANSFORMATION: map, switchMap, mergeMap, concatMap                         ║
 * ║  FILTERING: filter, take, first, last, distinctUntilChanged                  ║
 * ║  UTILITY: tap, delay, timeout, finalize                                      ║
 * ║  ERROR HANDLING: catchError, retry, retryWhen                                ║
 * ║  COMBINATION: merge, concat, combineLatest, forkJoin, zip                    ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-rxjs-operators',
  template: `
    <div class="demo-container">
      <h1>⚙️ RxJS Operators</h1>
      <span class="tag rxjs">RxJS</span>
      
      <section class="concept-card">
        <h2>What are Operators?</h2>
        <p>Pure functions that transform, filter, or combine observable streams.</p>
        <pre><code>observable$.pipe(
  map(x => x * 2),      // Transform
  filter(x => x > 5),   // Filter
  take(3)               // Limit
).subscribe(console.log);</code></pre>
      </section>

      <section class="concept-card">
        <h2>Creation Operators</h2>
        <div class="operators-grid">
          <div class="op-item">
            <h4>of()</h4>
            <code>of(1, 2, 3)</code>
            <p>Emit values synchronously</p>
            <button (click)="demoOf()">Run</button>
            <span class="result">{{ ofResult }}</span>
          </div>
          <div class="op-item">
            <h4>from()</h4>
            <code>from([1, 2, 3])</code>
            <p>Convert array/promise to observable</p>
            <button (click)="demoFrom()">Run</button>
            <span class="result">{{ fromResult }}</span>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Transformation Operators</h2>
        <div class="operators-grid">
          <div class="op-item">
            <h4>map()</h4>
            <code>map(x => x * 2)</code>
            <p>Transform each value</p>
            <button (click)="demoMap()">Run</button>
            <span class="result">{{ mapResult }}</span>
          </div>
          <div class="op-item">
            <h4>filter()</h4>
            <code>filter(x => x > 2)</code>
            <p>Only pass values that match condition</p>
            <button (click)="demoFilter()">Run</button>
            <span class="result">{{ filterResult }}</span>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>🔥 Higher-Order Mapping (Common Interview Topic!)</h2>
        <div class="hot-topic">
          <div class="op-compare">
            <div class="op-detail">
              <h4>switchMap</h4>
              <p>Cancels previous inner observable</p>
              <code>Use for: Search autocomplete, latest only</code>
            </div>
            <div class="op-detail">
              <h4>mergeMap</h4>
              <p>Runs all inner observables concurrently</p>
              <code>Use for: Parallel requests, all matter</code>
            </div>
            <div class="op-detail">
              <h4>concatMap</h4>
              <p>Waits for previous to complete</p>
              <code>Use for: Sequential operations, order matters</code>
            </div>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Utility Operators</h2>
        <div class="operators-grid">
          <div class="op-item">
            <h4>tap()</h4>
            <code>tap(x => console.log(x))</code>
            <p>Side effects (logging, debugging)</p>
          </div>
          <div class="op-item">
            <h4>take()</h4>
            <code>take(3)</code>
            <p>Take first N values then complete</p>
          </div>
          <div class="op-item">
            <h4>debounceTime()</h4>
            <code>debounceTime(300)</code>
            <p>Wait before emitting (search input)</p>
          </div>
          <div class="op-item">
            <h4>distinctUntilChanged()</h4>
            <code>distinctUntilChanged()</code>
            <p>Only emit if value changed</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Error Handling</h2>
        <div class="operators-grid">
          <div class="op-item">
            <h4>catchError()</h4>
            <code>catchError(err => of('fallback'))</code>
            <p>Handle errors, return fallback</p>
          </div>
          <div class="op-item">
            <h4>retry()</h4>
            <code>retry(3)</code>
            <p>Retry failed observable N times</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Search Autocomplete Pattern</h2>
        <p>Classic interview example combining operators:</p>
        <pre><code>searchInput$.pipe(
  debounceTime(300),        // Wait for user to stop typing
  distinctUntilChanged(),   // Only if search term changed
  filter(term => term.length > 2), // Min 3 chars
  switchMap(term =>         // Cancel previous request
    this.http.get('/search?q=' + term)
  ),
  catchError(err => of([]))  // Handle error
).subscribe(results => {{ '{' }}
  this.results = results;
{{ '}' }});</code></pre>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>switchMap for search - cancels old requests</li>
          <li>mergeMap for parallel operations - all execute</li>
          <li>concatMap for sequential - maintains order</li>
          <li>tap() for side effects - doesn't modify stream</li>
          <li>Always handle errors with catchError()</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 900px; }
    h1 { margin-bottom: 0.5rem; }
    .tag.rxjs { background: var(--accent-purple); }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-purple); margin-bottom: 0.5rem; }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin: 1rem 0;
    }
    code { font-size: 0.8rem; }
    .operators-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .op-item {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      border-left: 3px solid var(--accent-blue);
    }
    .op-item h4 { color: var(--accent-green); margin-bottom: 0.5rem; }
    .op-item code {
      display: block;
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
      margin-bottom: 0.5rem;
    }
    .op-item p { font-size: 0.875rem; color: var(--text-secondary); }
    button {
      background: var(--accent-purple);
      color: white;
      border: none;
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.8rem;
      margin-top: 0.5rem;
    }
    .result {
      display: block;
      margin-top: 0.5rem;
      color: var(--accent-green);
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.875rem;
    }
    .hot-topic {
      background: linear-gradient(135deg, var(--bg-secondary), rgba(163, 113, 247, 0.1));
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .op-compare {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
    .op-detail {
      background: var(--bg-card);
      padding: 1rem;
      border-radius: 6px;
    }
    .op-detail h4 { color: var(--accent-orange); margin-bottom: 0.5rem; }
    .op-detail p { font-size: 0.875rem; margin-bottom: 0.5rem; }
    .op-detail code {
      display: block;
      background: var(--bg-secondary);
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
    }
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
export class RxjsOperatorsComponent {
  ofResult = '';
  fromResult = '';
  mapResult = '';
  filterResult = '';

  demoOf(): void {
    const values: number[] = [];
    of(1, 2, 3).subscribe({
      next: val => values.push(val),
      complete: () => this.ofResult = values.join(', ')
    });
  }

  demoFrom(): void {
    const values: string[] = [];
    from(['A', 'B', 'C']).subscribe({
      next: val => values.push(val),
      complete: () => this.fromResult = values.join(', ')
    });
  }

  demoMap(): void {
    const values: number[] = [];
    of(1, 2, 3).pipe(
      map(x => x * 2)
    ).subscribe({
      next: val => values.push(val),
      complete: () => this.mapResult = `[1,2,3] × 2 = ${values.join(', ')}`
    });
  }

  demoFilter(): void {
    const values: number[] = [];
    of(1, 2, 3, 4, 5).pipe(
      filter(x => x > 2)
    ).subscribe({
      next: val => values.push(val),
      complete: () => this.filterResult = `[1,2,3,4,5] > 2 = ${values.join(', ')}`
    });
  }
}

