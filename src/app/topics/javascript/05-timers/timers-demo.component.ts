import { Component, OnDestroy } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: setTimeout & setInterval                                   ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  setTimeout:                                                                 ║
 * ║  - Executes callback ONCE after specified delay                              ║
 * ║  - Returns timer ID (use with clearTimeout)                                  ║
 * ║                                                                              ║
 * ║  setInterval:                                                                ║
 * ║  - Executes callback REPEATEDLY at specified interval                        ║
 * ║  - Returns interval ID (use with clearInterval)                              ║
 * ║                                                                              ║
 * ║  IMPORTANT:                                                                  ║
 * ║  - Timers go to Web API, then Task Queue, then Event Loop picks them up      ║
 * ║  - Minimum delay is ~4ms (browsers throttle)                                 ║
 * ║  - Always clear timers to prevent memory leaks!                              ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-timers-demo',
  template: `
    <div class="demo-container">
      <h1>⏱️ setTimeout & setInterval</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>setTimeout - Execute Once</h2>
        <pre><code>const timerId = setTimeout(() => {{ '{' }}
  console.log('Executed after 2 seconds');
{{ '}' }}, 2000);

// Cancel before execution
clearTimeout(timerId);</code></pre>
        
        <div class="demo-box">
          <button (click)="startTimeout()">Start Timeout (2s)</button>
          <button (click)="cancelTimeout()" [disabled]="!timeoutActive">Cancel</button>
          <p>Status: <strong>{{ timeoutStatus }}</strong></p>
        </div>
      </section>

      <section class="concept-card">
        <h2>setInterval - Execute Repeatedly</h2>
        <pre><code>const intervalId = setInterval(() => {{ '{' }}
  console.log('Tick');
{{ '}' }}, 1000);

// Stop the interval
clearInterval(intervalId);</code></pre>
        
        <div class="demo-box">
          <button (click)="startInterval()">Start Interval</button>
          <button (click)="stopInterval()" [disabled]="!intervalActive">Stop</button>
          <p>Counter: <strong>{{ intervalCount }}</strong></p>
        </div>
      </section>

      <section class="concept-card">
        <h2>Event Loop & Timers</h2>
        <div class="event-loop">
          <div class="loop-step">
            <span>1️⃣</span>
            <p>setTimeout called → Timer goes to Web API</p>
          </div>
          <div class="loop-step">
            <span>2️⃣</span>
            <p>Timer expires → Callback to Task Queue</p>
          </div>
          <div class="loop-step">
            <span>3️⃣</span>
            <p>Call Stack empty → Event Loop picks callback</p>
          </div>
          <div class="loop-step">
            <span>4️⃣</span>
            <p>Callback executes on Call Stack</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>🔥 Tricky Interview Question</h2>
        <pre><code>console.log('1');
setTimeout(() => console.log('2'), 0);
console.log('3');

// Output: 1, 3, 2
// Why? setTimeout(fn, 0) still goes through task queue!</code></pre>
        
        <div class="demo-box">
          <button (click)="demoEventLoop()">Run Demo</button>
          <p>Output: <strong>{{ eventLoopResult }}</strong></p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>setTimeout(fn, 0) doesn't execute immediately - goes to task queue</li>
          <li>setInterval can "drift" - use recursive setTimeout for precision</li>
          <li>Browser throttles timers to 4ms minimum</li>
          <li>Background tabs may have throttled timers (1000ms+)</li>
          <li>Always clearTimeout/clearInterval to prevent memory leaks</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 800px; }
    h1 { margin-bottom: 0.5rem; }
    .tag.javascript { background: var(--accent-orange); }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-orange); margin-bottom: 0.5rem; }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin-top: 0.5rem;
    }
    code { font-size: 0.8rem; }
    .demo-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    button {
      background: var(--accent-orange);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      margin-right: 0.5rem;
    }
    button:disabled {
      background: var(--text-secondary);
      cursor: not-allowed;
    }
    .event-loop {
      margin-top: 1rem;
    }
    .loop-step {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem;
      background: var(--bg-secondary);
      border-radius: 6px;
      margin-bottom: 0.5rem;
    }
    .loop-step span { font-size: 1.5rem; }
    .loop-step p { margin: 0; }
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
export class TimersDemoComponent implements OnDestroy {
  timeoutStatus = 'Not started';
  timeoutActive = false;
  private timeoutId: any;

  intervalCount = 0;
  intervalActive = false;
  private intervalId: any;

  eventLoopResult = '';

  startTimeout(): void {
    this.timeoutActive = true;
    this.timeoutStatus = 'Waiting... (2 seconds)';
    
    this.timeoutId = setTimeout(() => {
      this.timeoutStatus = 'Executed! ✅';
      this.timeoutActive = false;
    }, 2000);
  }

  cancelTimeout(): void {
    clearTimeout(this.timeoutId);
    this.timeoutStatus = 'Cancelled! ❌';
    this.timeoutActive = false;
  }

  startInterval(): void {
    this.intervalActive = true;
    this.intervalCount = 0;
    
    this.intervalId = setInterval(() => {
      this.intervalCount++;
    }, 500);
  }

  stopInterval(): void {
    clearInterval(this.intervalId);
    this.intervalActive = false;
  }

  demoEventLoop(): void {
    const results: string[] = [];
    
    results.push('1');
    setTimeout(() => {
      results.push('2');
      this.eventLoopResult = results.join(', ');
    }, 0);
    results.push('3');
    
    this.eventLoopResult = results.join(', ') + ' (waiting for 2...)';
  }

  ngOnDestroy(): void {
    clearTimeout(this.timeoutId);
    clearInterval(this.intervalId);
  }
}

