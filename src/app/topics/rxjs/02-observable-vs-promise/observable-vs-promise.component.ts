import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: OBSERVABLE VS PROMISE                                      ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  KEY DIFFERENCES:                                                            ║
 * ║                                                                              ║
 * ║  OBSERVABLE                          PROMISE                                 ║
 * ║  ──────────────────────────────────────────────────────────────────────      ║
 * ║  Multiple values over time           Single value                            ║
 * ║  Lazy (starts on subscribe)          Eager (starts immediately)              ║
 * ║  Cancelable (unsubscribe)            Not cancelable                          ║
 * ║  Has operators (map, filter, etc)    Limited chaining (.then)                ║
 * ║  Can be sync or async                Always async                            ║
 * ║                                                                              ║
 * ║  WHEN TO USE:                                                                ║
 * ║  Observable: HTTP requests, WebSockets, user events, real-time data         ║
 * ║  Promise: One-time async operations, simple async/await scenarios           ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-observable-vs-promise',
  template: `
    <div class="demo-container">
      <h1>🔄 Observable vs Promise</h1>
      <span class="tag rxjs">RxJS</span>
      
      <section class="concept-card">
        <h2>Key Differences</h2>
        <table class="comparison-table">
          <tr>
            <th>Feature</th>
            <th>Observable</th>
            <th>Promise</th>
          </tr>
          <tr>
            <td>Values</td>
            <td>Multiple values over time</td>
            <td>Single value</td>
          </tr>
          <tr>
            <td>Execution</td>
            <td>Lazy (runs on subscribe)</td>
            <td>Eager (runs immediately)</td>
          </tr>
          <tr>
            <td>Cancelable</td>
            <td>✅ Yes (unsubscribe)</td>
            <td>❌ No</td>
          </tr>
          <tr>
            <td>Operators</td>
            <td>Many (map, filter, etc.)</td>
            <td>Limited (.then, .catch)</td>
          </tr>
          <tr>
            <td>Timing</td>
            <td>Can be sync or async</td>
            <td>Always async</td>
          </tr>
        </table>
      </section>

      <section class="concept-card">
        <h2>Demo: Multiple Values</h2>
        <div class="comparison-demo">
          <div class="demo-item">
            <h4>Observable</h4>
            <button (click)="demoObservable()">Run Observable</button>
            <p>Values: <strong>{{ observableValues }}</strong></p>
            <p class="info">Emits multiple values!</p>
          </div>
          <div class="demo-item">
            <h4>Promise</h4>
            <button (click)="demoPromise()">Run Promise</button>
            <p>Value: <strong>{{ promiseValue }}</strong></p>
            <p class="info">Single value only</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Demo: Lazy vs Eager</h2>
        <div class="example-box">
          <h4>Observable (Lazy):</h4>
          <pre><code>const obs$ = new Observable(subscriber => {{ '{' }}
  console.log('Observable executing...'); // Only logs when subscribed!
  subscriber.next('value');
{{ '}' }});
// Nothing happens until: obs$.subscribe();</code></pre>
          
          <h4>Promise (Eager):</h4>
          <pre><code>const promise = new Promise(resolve => {{ '{' }}
  console.log('Promise executing...'); // Logs immediately!
  resolve('value');
{{ '}' }});
// Executes immediately, even without .then()</code></pre>
        </div>
      </section>

      <section class="concept-card">
        <h2>Demo: Cancellation</h2>
        <div class="example-box">
          <button (click)="startCancelDemo()">Start Observable</button>
          <button (click)="cancelObservable()" [disabled]="!canCancel">Cancel</button>
          <p>Status: <strong>{{ cancelStatus }}</strong></p>
          <p class="info">Observable can be cancelled, Promise cannot!</p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Observable is like a stream, Promise is like a single async value</li>
          <li>Angular HttpClient returns Observables - can cancel requests</li>
          <li>Use toPromise() or lastValueFrom() to convert Observable to Promise</li>
          <li>Observables support retry logic with operators</li>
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
    .comparison-demo {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 1rem;
    }
    .demo-item {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
    }
    .demo-item h4 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    button {
      background: var(--accent-purple);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      margin-right: 0.5rem;
    }
    button:disabled {
      background: var(--text-secondary);
      cursor: not-allowed;
    }
    .info { color: var(--text-secondary); font-size: 0.875rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .example-box h4 { color: var(--accent-green); margin-top: 1rem; }
    .example-box h4:first-child { margin-top: 0; }
    pre {
      background: var(--bg-primary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin-top: 0.5rem;
    }
    code { font-size: 0.8rem; }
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
export class ObservableVsPromiseComponent {
  observableValues = '';
  promiseValue = '';
  cancelStatus = 'Not started';
  canCancel = false;
  
  private subscription: any;

  demoObservable(): void {
    // Observable can emit multiple values
    this.observableValues = '';
    const values: number[] = [];
    
    of(1, 2, 3, 4, 5).pipe(
      delay(100)
    ).subscribe({
      next: val => {
        values.push(val);
        this.observableValues = values.join(', ');
      },
      complete: () => this.observableValues += ' (complete)'
    });
  }

  demoPromise(): void {
    // Promise resolves with single value
    this.promiseValue = '';
    
    new Promise<number>(resolve => {
      resolve(42); // Can only resolve once!
    }).then(val => {
      this.promiseValue = val.toString();
    });
  }

  startCancelDemo(): void {
    this.canCancel = true;
    this.cancelStatus = 'Running... 0';
    let count = 0;
    
    // Create a cancellable observable
    const observable$ = new Observable<number>(subscriber => {
      const intervalId = setInterval(() => {
        count++;
        subscriber.next(count);
      }, 500);
      
      // Cleanup function - runs on unsubscribe
      return () => {
        clearInterval(intervalId);
        console.log('Observable cleaned up!');
      };
    });

    this.subscription = observable$.subscribe(val => {
      this.cancelStatus = `Running... ${val}`;
    });
  }

  cancelObservable(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.cancelStatus = 'Cancelled!';
      this.canCancel = false;
    }
  }
}

