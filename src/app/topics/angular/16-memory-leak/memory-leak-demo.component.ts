import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, Subscription, interval, takeUntil } from 'rxjs';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: MEMORY LEAKS IN ANGULAR                                    ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  COMMON CAUSES OF MEMORY LEAKS:                                              ║
 * ║                                                                              ║
 * ║  1. Unsubscribed Observables                                                 ║
 * ║     - HTTP requests (usually auto-complete, but not always)                  ║
 * ║     - Interval/timer subscriptions                                           ║
 * ║     - EventEmitter subscriptions                                             ║
 * ║     - Router events                                                          ║
 * ║                                                                              ║
 * ║  2. Event Listeners                                                          ║
 * ║     - addEventListener without removeEventListener                           ║
 * ║                                                                              ║
 * ║  3. SetInterval/SetTimeout                                                   ║
 * ║     - Not cleared on component destroy                                       ║
 * ║                                                                              ║
 * ║  SOLUTIONS:                                                                  ║
 * ║  1. Unsubscribe in ngOnDestroy                                               ║
 * ║  2. Use async pipe (auto-unsubscribes)                                       ║
 * ║  3. takeUntil() with destroy$ Subject                                        ║
 * ║  4. take(1) for one-time subscriptions                                       ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-memory-leak-demo',
  template: `
    <div class="demo-container">
      <h1>🚰 Memory Leaks</h1>
      <span class="tag angular">Performance</span>
      
      <section class="concept-card warning">
        <h2>⚠️ Common Memory Leak Causes</h2>
        <ul>
          <li>Observable subscriptions not unsubscribed</li>
          <li>Event listeners not removed</li>
          <li>setInterval/setTimeout not cleared</li>
          <li>References to detached DOM elements</li>
        </ul>
      </section>

      <section class="concept-card">
        <h2>❌ Bad Example (Memory Leak)</h2>
        <div class="example-box bad">
          <pre><code>ngOnInit() {{ '{' }}
  // 🚨 MEMORY LEAK! Never unsubscribed!
  interval(1000).subscribe(val => {{ '{' }}
    this.counter = val;
  {{ '}' }});
{{ '}' }}</code></pre>
          <p class="danger">Subscription continues even after component destroyed!</p>
        </div>
      </section>

      <section class="concept-card">
        <h2>✅ Solution 1: Manual Unsubscribe</h2>
        <div class="example-box good">
          <pre><code>private subscription!: Subscription;

ngOnInit() {{ '{' }}
  this.subscription = interval(1000).subscribe(val => {{ '{' }}
    this.counter = val;
  {{ '}' }});
{{ '}' }}

ngOnDestroy() {{ '{' }}
  this.subscription.unsubscribe(); // ✅ Clean up!
{{ '}' }}</code></pre>
        </div>
      </section>

      <section class="concept-card">
        <h2>✅ Solution 2: takeUntil Pattern (Recommended)</h2>
        <div class="example-box good">
          <pre><code>private destroy$ = new Subject&lt;void&gt;();

ngOnInit() {{ '{' }}
  interval(1000).pipe(
    takeUntil(this.destroy$) // ✅ Auto-unsubscribe
  ).subscribe(val => {{ '{' }}
    this.counter = val;
  {{ '}' }});
{{ '}' }}

ngOnDestroy() {{ '{' }}
  this.destroy$.next();
  this.destroy$.complete();
{{ '}' }}</code></pre>
        </div>
      </section>

      <section class="concept-card">
        <h2>✅ Solution 3: Async Pipe (Best for Templates)</h2>
        <div class="example-box good">
          <pre><code>// In component
counter$ = interval(1000);

// In template - auto subscribes AND unsubscribes!
&lt;p&gt;{{ '{{' }} counter$ | async {{ '}}' }}&lt;/p&gt;</code></pre>
          <p class="success">Async pipe handles subscription lifecycle automatically!</p>
        </div>
      </section>

      <section class="concept-card">
        <h2>Live Demo</h2>
        <div class="example-box">
          <p>Counter (with takeUntil): <strong>{{ counter }}</strong></p>
          <p>Counter (async pipe): <strong>{{ counter$ | async }}</strong></p>
          <p class="info">Navigate away from this page to test cleanup</p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>HTTP requests usually complete, but subscribe to router/store doesn't</li>
          <li>takeUntil should be last operator in pipe chain</li>
          <li>async pipe is preferred - no manual subscription management</li>
          <li>Use Chrome DevTools Memory tab to detect leaks</li>
          <li>Third-party libraries may require manual cleanup</li>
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
    .concept-card.warning {
      border-color: var(--accent-orange);
      background: linear-gradient(135deg, var(--bg-card), rgba(210, 153, 34, 0.1));
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .example-box.bad { border-left: 4px solid var(--accent-red); }
    .example-box.good { border-left: 4px solid var(--accent-green); }
    pre {
      background: var(--bg-primary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
    }
    code { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; }
    .danger { color: var(--accent-red); font-size: 0.875rem; margin-top: 0.5rem; }
    .success { color: var(--accent-green); font-size: 0.875rem; margin-top: 0.5rem; }
    .info { color: var(--text-secondary); font-size: 0.875rem; }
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
export class MemoryLeakDemoComponent implements OnInit, OnDestroy {
  counter = 0;
  
  // For async pipe demo
  counter$ = interval(1000);
  
  // takeUntil pattern - the recommended approach
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    // ✅ Using takeUntil pattern
    interval(1000).pipe(
      takeUntil(this.destroy$)
    ).subscribe(val => {
      this.counter = val;
      console.log('Counter:', val);
    });
  }

  ngOnDestroy(): void {
    // ✅ Trigger unsubscribe for all takeUntil subscriptions
    this.destroy$.next();
    this.destroy$.complete();
    console.log('Component destroyed - subscriptions cleaned up');
  }
}

