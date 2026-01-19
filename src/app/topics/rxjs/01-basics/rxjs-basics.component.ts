import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject, Subscription, of, from, interval } from 'rxjs';
import { take } from 'rxjs/operators';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: RXJS BASICS                                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS RXJS?                                                               ║
 * ║  - Reactive Extensions for JavaScript                                        ║
 * ║  - Library for reactive programming using Observables                        ║
 * ║  - Handles async data streams                                                ║
 * ║  - Used extensively in Angular (HttpClient, Router, Forms)                   ║
 * ║                                                                              ║
 * ║  CORE CONCEPTS:                                                              ║
 * ║  1. Observable - Data stream (producer)                                      ║
 * ║  2. Observer - Consumes values (subscriber)                                  ║
 * ║  3. Subscription - Execution of observable                                   ║
 * ║  4. Operators - Transform/filter data                                        ║
 * ║  5. Subject - Both observable and observer                                   ║
 * ║                                                                              ║
 * ║  COMMON USE IN ANGULAR:                                                      ║
 * ║  - HTTP requests (HttpClient returns Observable)                             ║
 * ║  - Route parameters (ActivatedRoute.params)                                  ║
 * ║  - Form value changes (FormControl.valueChanges)                             ║
 * ║  - Event handling                                                            ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-rxjs-basics',
  template: `
    <div class="demo-container">
      <h1>🔄 RxJS Basics</h1>
      <span class="tag rxjs">RxJS</span>
      
      <section class="concept-card">
        <h2>What is RxJS?</h2>
        <p>Reactive Extensions for JavaScript - A library for composing asynchronous 
           and event-based programs using observable sequences.</p>
        
        <div class="core-concepts">
          <div class="concept">
            <h4>Observable</h4>
            <p>Data stream that emits values over time</p>
          </div>
          <div class="concept">
            <h4>Observer</h4>
            <p>Object that receives values (next, error, complete)</p>
          </div>
          <div class="concept">
            <h4>Subscription</h4>
            <p>Represents execution, can be unsubscribed</p>
          </div>
          <div class="concept">
            <h4>Operators</h4>
            <p>Pure functions to transform data</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Creating Observables</h2>
        
        <div class="example-box">
          <h4>of() - Emit values synchronously:</h4>
          <code>of(1, 2, 3) → 1, 2, 3, complete</code>
          <p>Output: <strong>{{ ofResult }}</strong></p>
          <button (click)="demoOf()">Run of()</button>
          
          <h4>from() - Convert array/promise to observable:</h4>
          <code>from([1, 2, 3]) → 1, 2, 3, complete</code>
          <p>Output: <strong>{{ fromResult }}</strong></p>
          <button (click)="demoFrom()">Run from()</button>
          
          <h4>interval() - Emit numbers at interval:</h4>
          <code>interval(1000) → 0, 1, 2, 3...</code>
          <p>Output: <strong>{{ intervalResult }}</strong></p>
          <button (click)="demoInterval()">Run interval()</button>
        </div>
      </section>

      <section class="concept-card">
        <h2>Observer Structure</h2>
        <pre><code>observable.subscribe({{ '{' }}
  next: value => console.log('Value:', value),
  error: err => console.error('Error:', err),
  complete: () => console.log('Complete!')
{{ '}' }});</code></pre>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Observables are lazy - they don't execute until subscribed</li>
          <li>Observables can emit multiple values (unlike Promises)</li>
          <li>Always unsubscribe to prevent memory leaks</li>
          <li>RxJS is fundamental to Angular - HttpClient, Forms, Router all use it</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 800px; }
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
    .core-concepts {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .concept {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      border-left: 3px solid var(--accent-purple);
    }
    .concept h4 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .concept p { font-size: 0.875rem; color: var(--text-secondary); }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .example-box h4 { margin-top: 1rem; color: var(--accent-green); }
    .example-box h4:first-child { margin-top: 0; }
    code {
      display: block;
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.8rem;
      margin: 0.5rem 0;
    }
    button {
      background: var(--accent-purple);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      margin: 0.5rem 0;
    }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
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
export class RxjsBasicsComponent implements OnDestroy {
  ofResult = '';
  fromResult = '';
  intervalResult = '';
  
  private subscription?: Subscription;

  demoOf(): void {
    // of() - emit values synchronously
    const values: number[] = [];
    of(1, 2, 3).subscribe({
      next: val => values.push(val),
      complete: () => this.ofResult = values.join(', ') + ' (complete)'
    });
  }

  demoFrom(): void {
    // from() - convert array/iterable to observable
    const values: string[] = [];
    from(['A', 'B', 'C']).subscribe({
      next: val => values.push(val),
      complete: () => this.fromResult = values.join(', ') + ' (complete)'
    });
  }

  demoInterval(): void {
    // interval() - emit incrementing numbers
    this.subscription?.unsubscribe();
    const values: number[] = [];
    this.subscription = interval(500).pipe(
      take(5) // Take only 5 values
    ).subscribe({
      next: val => {
        values.push(val);
        this.intervalResult = values.join(', ');
      },
      complete: () => this.intervalResult += ' (complete)'
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}

