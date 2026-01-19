import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, BehaviorSubject, ReplaySubject, AsyncSubject, Subscription } from 'rxjs';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: SUBJECT VS BEHAVIORSUBJECT                                 ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  TYPES OF SUBJECTS:                                                          ║
 * ║                                                                              ║
 * ║  1. Subject                                                                  ║
 * ║     - No initial value                                                       ║
 * ║     - Late subscribers miss past emissions                                   ║
 * ║                                                                              ║
 * ║  2. BehaviorSubject                                                          ║
 * ║     - Requires initial value                                                 ║
 * ║     - Late subscribers get the LAST emitted value immediately                ║
 * ║     - Can get current value with .getValue()                                 ║
 * ║                                                                              ║
 * ║  3. ReplaySubject                                                            ║
 * ║     - No initial value required                                              ║
 * ║     - Replays N past emissions to new subscribers                            ║
 * ║                                                                              ║
 * ║  4. AsyncSubject                                                             ║
 * ║     - Only emits the LAST value, and only on complete()                      ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-subject-vs-behavior',
  template: `
    <div class="demo-container">
      <h1>📡 Subject vs BehaviorSubject</h1>
      <span class="tag rxjs">RxJS</span>
      
      <section class="concept-card">
        <h2>Types of Subjects</h2>
        <div class="subject-grid">
          <div class="subject-item">
            <h4>Subject</h4>
            <p>No initial value, late subscribers miss emissions</p>
          </div>
          <div class="subject-item behavior">
            <h4>BehaviorSubject</h4>
            <p>Has initial value, late subscribers get last value</p>
          </div>
          <div class="subject-item">
            <h4>ReplaySubject</h4>
            <p>Replays N past values to new subscribers</p>
          </div>
          <div class="subject-item">
            <h4>AsyncSubject</h4>
            <p>Only emits last value on complete()</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Demo: Subject vs BehaviorSubject</h2>
        
        <div class="comparison-demo">
          <div class="demo-box">
            <h4>Subject</h4>
            <button (click)="emitSubject()">Emit Value</button>
            <button (click)="subscribeSubject()">Subscribe Late</button>
            <p>Early subscriber: <strong>{{ subjectEarly }}</strong></p>
            <p>Late subscriber: <strong>{{ subjectLate }}</strong></p>
            <p class="info">Late subscriber misses previous emissions!</p>
          </div>
          
          <div class="demo-box behavior">
            <h4>BehaviorSubject (initial: 0)</h4>
            <button (click)="emitBehavior()">Emit Value</button>
            <button (click)="subscribeBehavior()">Subscribe Late</button>
            <p>Early subscriber: <strong>{{ behaviorEarly }}</strong></p>
            <p>Late subscriber: <strong>{{ behaviorLate }}</strong></p>
            <p class="info">Late subscriber gets last emitted value!</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Code Comparison</h2>
        <div class="code-comparison">
          <div class="code-box">
            <h4>Subject</h4>
            <pre><code>const subject = new Subject&lt;number&gt;();

subject.next(1); // Emitted, no one listening
subject.subscribe(v => console.log(v));
subject.next(2); // Output: 2
subject.next(3); // Output: 3</code></pre>
          </div>
          <div class="code-box">
            <h4>BehaviorSubject</h4>
            <pre><code>const behavior = new BehaviorSubject&lt;number&gt;(0);

behavior.next(1);
behavior.subscribe(v => console.log(v));
// Output: 1 (gets last value immediately!)
behavior.next(2); // Output: 2

// Can get current value:
behavior.getValue(); // Returns 2</code></pre>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>When to Use What?</h2>
        <table class="use-cases-table">
          <tr>
            <th>Type</th>
            <th>Use Case</th>
          </tr>
          <tr>
            <td>Subject</td>
            <td>Event emitter, don't need past values</td>
          </tr>
          <tr>
            <td>BehaviorSubject</td>
            <td>State management, need current value</td>
          </tr>
          <tr>
            <td>ReplaySubject</td>
            <td>Chat history, need last N messages</td>
          </tr>
          <tr>
            <td>AsyncSubject</td>
            <td>Only care about final result (rare)</td>
          </tr>
        </table>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>BehaviorSubject is commonly used for state management in services</li>
          <li>Subject is like EventEmitter - use for events</li>
          <li>BehaviorSubject.getValue() gets current value synchronously</li>
          <li>All subjects are multicast (multiple subscribers)</li>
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
    .subject-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .subject-item {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      border-left: 3px solid var(--accent-blue);
    }
    .subject-item.behavior {
      border-left-color: var(--accent-green);
    }
    .subject-item h4 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .subject-item.behavior h4 { color: var(--accent-green); }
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
    .demo-box.behavior {
      border-color: var(--accent-green);
    }
    .demo-box h4 { margin-bottom: 1rem; }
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
    .info { color: var(--text-secondary); font-size: 0.875rem; font-style: italic; }
    .code-comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 1rem;
    }
    .code-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
    }
    .code-box h4 { color: var(--accent-green); margin-bottom: 0.5rem; }
    pre {
      background: var(--bg-primary);
      padding: 0.75rem;
      border-radius: 4px;
      overflow-x: auto;
    }
    code { font-size: 0.75rem; }
    .use-cases-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    .use-cases-table th, .use-cases-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .use-cases-table th { background: var(--bg-secondary); }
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
export class SubjectVsBehaviorComponent implements OnInit, OnDestroy {
  // Subject Demo
  private subject = new Subject<number>();
  subjectEarly = '';
  subjectLate = 'Not subscribed yet';
  private subjectCounter = 0;
  
  // BehaviorSubject Demo
  private behaviorSubject = new BehaviorSubject<number>(0);
  behaviorEarly = '0 (initial)';
  behaviorLate = 'Not subscribed yet';
  private behaviorCounter = 0;
  
  private subscriptions: Subscription[] = [];

  ngOnInit(): void {
    // Early subscriber to Subject
    this.subscriptions.push(
      this.subject.subscribe(val => {
        this.subjectEarly = val.toString();
      })
    );
    
    // Early subscriber to BehaviorSubject
    this.subscriptions.push(
      this.behaviorSubject.subscribe(val => {
        this.behaviorEarly = val.toString();
      })
    );
  }

  emitSubject(): void {
    this.subjectCounter++;
    this.subject.next(this.subjectCounter);
  }

  subscribeSubject(): void {
    // Late subscriber - will NOT get previous values
    this.subscriptions.push(
      this.subject.subscribe(val => {
        this.subjectLate = val.toString();
      })
    );
    this.subjectLate = 'Subscribed! Waiting for next value...';
  }

  emitBehavior(): void {
    this.behaviorCounter++;
    this.behaviorSubject.next(this.behaviorCounter);
  }

  subscribeBehavior(): void {
    // Late subscriber - WILL get last value immediately
    this.subscriptions.push(
      this.behaviorSubject.subscribe(val => {
        this.behaviorLate = val.toString() + ' (got immediately!)';
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}

