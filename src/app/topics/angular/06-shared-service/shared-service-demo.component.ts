import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { DataShareService } from './data-share.service';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: COMPONENT-TO-COMPONENT DATA TRANSFER (NON PARENT-CHILD)    ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  USE SHARED SERVICE WITH SUBJECT/BEHAVIORSUBJECT                             ║
 * ║                                                                              ║
 * ║  Why use this pattern?                                                       ║
 * ║  - Components are NOT in parent-child relationship                           ║
 * ║  - Sibling components need to communicate                                    ║
 * ║  - Data needs to be shared across the app                                    ║
 * ║                                                                              ║
 * ║  Pattern:                                                                    ║
 * ║  1. Create a shared service with Subject/BehaviorSubject                     ║
 * ║  2. Service has method to emit new values                                    ║
 * ║  3. Service exposes observable for components to subscribe                   ║
 * ║  4. Components inject service and subscribe to updates                       ║
 * ║                                                                              ║
 * ║  Subject vs BehaviorSubject:                                                 ║
 * ║  - Subject: No initial value, late subscribers miss past emissions           ║
 * ║  - BehaviorSubject: Has initial value, late subscribers get last value       ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-shared-service-demo',
  template: `
    <div class="demo-container">
      <h1>🔄 Shared Service Communication</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>Pattern Overview</h2>
        <p>Use a shared service with Subject/BehaviorSubject for communication 
           between non-related components.</p>
        
        <div class="diagram">
          <div class="component-box">Component A</div>
          <div class="arrow">→ emit →</div>
          <div class="service-box">Shared Service<br>(BehaviorSubject)</div>
          <div class="arrow">→ subscribe →</div>
          <div class="component-box">Component B</div>
        </div>
      </section>

      <div class="components-grid">
        <!-- Sender Component -->
        <section class="concept-card sender">
          <h2>📤 Sender Component</h2>
          <input [(ngModel)]="messageToSend" placeholder="Type message...">
          <button (click)="sendMessage()">Send via Service</button>
        </section>

        <!-- Receiver Component -->
        <section class="concept-card receiver">
          <h2>📥 Receiver Component</h2>
          <p>Received: <strong>{{ receivedMessage }}</strong></p>
          <p class="info">Updates automatically via subscription</p>
        </section>
      </div>

      <section class="concept-card code-example">
        <h2>Service Structure</h2>
        <pre><code>@Injectable({{ '{' }} providedIn: 'root' {{ '}' }})
export class DataShareService {{ '{' }}
  private messageSource = new BehaviorSubject&lt;string&gt;('initial');
  
  // Expose as observable (readonly)
  message$ = this.messageSource.asObservable();
  
  // Method to update value
  updateMessage(message: string) {{ '{' }}
    this.messageSource.next(message);
  {{ '}' }}
{{ '}' }}</code></pre>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Use BehaviorSubject when you need initial value or late subscriber to get latest</li>
          <li>Use Subject when you only care about future emissions</li>
          <li>Always expose Subject as Observable using .asObservable() (encapsulation)</li>
          <li>Unsubscribe in ngOnDestroy to prevent memory leaks</li>
          <li>Consider using async pipe instead of manual subscription</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 900px; }
    h1 { margin-bottom: 0.5rem; }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .diagram {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin: 1.5rem 0;
      flex-wrap: wrap;
    }
    .component-box {
      background: var(--accent-blue);
      color: white;
      padding: 1rem;
      border-radius: 6px;
      font-weight: 500;
    }
    .service-box {
      background: var(--accent-purple);
      color: white;
      padding: 1rem;
      border-radius: 6px;
      text-align: center;
    }
    .arrow { color: var(--accent-green); font-size: 1.25rem; }
    .components-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .sender { border: 2px solid var(--accent-green); }
    .receiver { border: 2px solid var(--accent-orange); }
    .sender h2 { color: var(--accent-green); }
    .receiver h2 { color: var(--accent-orange); }
    input {
      width: 100%;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      padding: 0.75rem;
      border-radius: 4px;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }
    button {
      background: var(--accent-green);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
    }
    .info { color: var(--text-secondary); font-size: 0.875rem; }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
    }
    code { font-family: 'JetBrains Mono', monospace; font-size: 0.875rem; }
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
export class SharedServiceDemoComponent implements OnInit, OnDestroy {
  messageToSend = '';
  receivedMessage = '';
  private subscription!: Subscription;

  constructor(private dataShareService: DataShareService) {}

  ngOnInit(): void {
    // TODO: Subscribe to the shared service
    this.subscription = this.dataShareService.message$.subscribe(
      message => this.receivedMessage = message
    );
  }

  sendMessage(): void {
    // TODO: Emit message through the service
    this.dataShareService.updateMessage(this.messageToSend);
    this.messageToSend = '';
  }

  ngOnDestroy(): void {
    // TODO: Always unsubscribe to prevent memory leaks!
    this.subscription?.unsubscribe();
  }
}

