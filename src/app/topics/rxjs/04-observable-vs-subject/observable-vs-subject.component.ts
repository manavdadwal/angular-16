import { Component, OnDestroy } from '@angular/core';
import { Observable, Subject, Subscription } from 'rxjs';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: OBSERVABLE VS SUBJECT                                      ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  OBSERVABLE:                                                                 ║
 * ║  - Unicast: Each subscriber gets independent execution                       ║
 * ║  - Cold: Starts producing values when subscribed                             ║
 * ║  - Cannot push values from outside (producer is inside)                      ║
 * ║                                                                              ║
 * ║  SUBJECT:                                                                    ║
 * ║  - Multicast: All subscribers share the same execution                       ║
 * ║  - Hot: Already producing values (subscribers join the stream)               ║
 * ║  - Can push values using .next() from outside                                ║
 * ║  - Is both Observable AND Observer                                           ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-observable-vs-subject',
  template: `
    <div class="demo-container">
      <h1>🔄 Observable vs Subject</h1>
      <span class="tag rxjs">RxJS</span>
      
      <section class="concept-card">
        <h2>Key Differences</h2>
        <table class="comparison-table">
          <tr>
            <th>Feature</th>
            <th>Observable</th>
            <th>Subject</th>
          </tr>
          <tr>
            <td>Casting</td>
            <td>Unicast (one-to-one)</td>
            <td>Multicast (one-to-many)</td>
          </tr>
          <tr>
            <td>Temperature</td>
            <td>Cold (lazy)</td>
            <td>Hot (eager)</td>
          </tr>
          <tr>
            <td>Push values</td>
            <td>❌ No (producer inside)</td>
            <td>✅ Yes (.next())</td>
          </tr>
          <tr>
            <td>Role</td>
            <td>Only Observable</td>
            <td>Observable + Observer</td>
          </tr>
        </table>
      </section>

      <section class="concept-card">
        <h2>Demo: Unicast vs Multicast</h2>
        
        <div class="comparison-demo">
          <div class="demo-box">
            <h4>Observable (Unicast)</h4>
            <button (click)="subscribeObservable()">Add Subscriber</button>
            <p>Each subscriber gets different random number!</p>
            <ul>
              <li *ngFor="let val of observableValues">Subscriber: {{ val }}</li>
            </ul>
          </div>
          
          <div class="demo-box subject">
            <h4>Subject (Multicast)</h4>
            <button (click)="subscribeSubject()">Add Subscriber</button>
            <button (click)="emitToSubject()">Emit Value</button>
            <p>All subscribers get the SAME value!</p>
            <ul>
              <li *ngFor="let val of subjectValues; let i = index">
                Subscriber {{ i + 1 }}: {{ val }}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Cold vs Hot Observable</h2>
        <div class="temp-comparison">
          <div class="temp-box cold">
            <h4>🥶 Cold Observable</h4>
            <p>Producer created INSIDE Observable</p>
            <pre><code>const cold$ = new Observable(sub => {{ '{' }}
  // Producer created for EACH subscriber
  sub.next(Math.random());
{{ '}' }});</code></pre>
            <p class="note">Each subscriber triggers new execution</p>
          </div>
          <div class="temp-box hot">
            <h4>🔥 Hot Observable (Subject)</h4>
            <p>Producer exists OUTSIDE Observable</p>
            <pre><code>const subject = new Subject();

// Producer is external
subject.next(Math.random());

// All subscribers get same value</code></pre>
            <p class="note">Subscribers share single execution</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Subject as Both Observable and Observer</h2>
        <pre><code>const subject = new Subject&lt;number&gt;();

// As Observable - can be subscribed to
subject.subscribe(val => console.log('A:', val));
subject.subscribe(val => console.log('B:', val));

// As Observer - can receive values
subject.next(1); // Both A and B log: 1
subject.next(2); // Both A and B log: 2

// Can subscribe to another Observable
someObservable$.subscribe(subject);</code></pre>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>HTTP requests are cold - each subscriber makes new request</li>
          <li>Subject is used to convert unicast to multicast</li>
          <li>shareReplay() operator can make cold observable behave hot</li>
          <li>Subject can be used as a bridge between Observable and Observer</li>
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
    .demo-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      border: 2px solid var(--accent-blue);
    }
    .demo-box.subject {
      border-color: var(--accent-green);
    }
    .demo-box h4 { margin-bottom: 0.5rem; }
    button {
      background: var(--accent-purple);
      color: white;
      border: none;
      padding: 0.5rem 0.75rem;
      border-radius: 6px;
      cursor: pointer;
      margin-right: 0.5rem;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
    }
    ul { margin-top: 0.5rem; padding-left: 1.5rem; }
    li { margin-bottom: 0.25rem; }
    .temp-comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 1rem;
    }
    .temp-box {
      padding: 1rem;
      border-radius: 6px;
    }
    .temp-box.cold {
      background: rgba(88, 166, 255, 0.1);
      border: 1px solid var(--accent-blue);
    }
    .temp-box.hot {
      background: rgba(248, 81, 73, 0.1);
      border: 1px solid var(--accent-red);
    }
    .temp-box h4 { margin-bottom: 0.5rem; }
    pre {
      background: var(--bg-primary);
      padding: 0.75rem;
      border-radius: 4px;
      overflow-x: auto;
      margin: 0.5rem 0;
    }
    code { font-size: 0.75rem; }
    .note { font-size: 0.8rem; color: var(--text-secondary); font-style: italic; }
    .interview-tips {
      background: linear-gradient(135deg, var(--bg-card), var(--bg-secondary));
      border: 1px solid var(--accent-orange);
      border-radius: 8px;
      padding: 1.5rem;
    }
    .interview-tips h2 { color: var(--accent-orange); }
  `]
})
export class ObservableVsSubjectComponent implements OnDestroy {
  observableValues: number[] = [];
  subjectValues: string[] = [];
  
  private subject = new Subject<number>();
  private subscriptions: Subscription[] = [];
  private subjectSubscriberCount = 0;

  // Cold Observable - each subscriber gets independent execution
  private coldObservable$ = new Observable<number>(subscriber => {
    // This runs for EACH subscriber
    const randomValue = Math.random();
    subscriber.next(randomValue);
    subscriber.complete();
  });

  subscribeObservable(): void {
    // Each subscription triggers new execution
    this.coldObservable$.subscribe(val => {
      this.observableValues.push(Number(val.toFixed(4)));
    });
  }

  subscribeSubject(): void {
    this.subjectSubscriberCount++;
    const subscriberId = this.subjectSubscriberCount;
    
    // All subscribers share same execution
    this.subscriptions.push(
      this.subject.subscribe(val => {
        this.subjectValues[subscriberId - 1] = val.toFixed(4);
      })
    );
    this.subjectValues.push('Waiting...');
  }

  emitToSubject(): void {
    // Same value goes to ALL subscribers
    this.subject.next(Math.random());
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}

