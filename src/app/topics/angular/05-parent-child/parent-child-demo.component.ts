import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: PARENT-CHILD DATA TRANSFER                                 ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  TWO MAIN APPROACHES:                                                        ║
 * ║                                                                              ║
 * ║  1. @Input() - Parent → Child                                                ║
 * ║     - Pass data from parent to child via property binding                    ║
 * ║     - Child declares @Input() property                                       ║
 * ║     - Parent binds: <child [inputProp]="parentData">                         ║
 * ║                                                                              ║
 * ║  2. @Output() - Child → Parent                                               ║
 * ║     - Child emits events using EventEmitter                                  ║
 * ║     - Parent listens: <child (outputEvent)="handler($event)">                ║
 * ║                                                                              ║
 * ║  ADDITIONAL METHODS:                                                         ║
 * ║  - @ViewChild / @ViewChildren - Access child from parent                     ║
 * ║  - Template reference variables (#child)                                     ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-parent-child-demo',
  template: `
    <div class="demo-container">
      <h1>↕️ Parent-Child Data Transfer</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card parent-section">
        <h2>Parent Component</h2>
        <p>This is the parent. It manages the data.</p>
        
        <div class="data-display">
          <p><strong>Parent Data:</strong> {{ parentMessage }}</p>
          <p><strong>Received from Child:</strong> {{ receivedFromChild }}</p>
        </div>

        <input 
          [(ngModel)]="parentMessage" 
          placeholder="Type message to send to child..."
        >
      </section>

      <div class="arrow-down">⬇️ @Input()</div>

      <!-- Child receiving data via @Input -->
      <app-child-input [message]="parentMessage"></app-child-input>

      <div class="arrow-up">⬆️ @Output()</div>

      <!-- Child sending data via @Output -->
      <app-child-output (messageEvent)="receiveMessage($event)"></app-child-output>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>@Input() with setter can intercept and transform incoming values</li>
          <li>Use ngOnChanges to react to multiple input changes</li>
          <li>@Output() must use EventEmitter&lt;T&gt;</li>
          <li>@ViewChild static option: true for *ngIf, false for immediate access</li>
          <li>Consider OnPush change detection for better performance</li>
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
    .parent-section { border: 2px solid var(--accent-blue); }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .data-display {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin: 1rem 0;
    }
    input {
      width: 100%;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      padding: 0.75rem;
      border-radius: 4px;
      color: var(--text-primary);
    }
    .arrow-down, .arrow-up {
      text-align: center;
      padding: 0.5rem;
      font-size: 1.25rem;
      color: var(--accent-green);
    }
    .interview-tips {
      background: linear-gradient(135deg, var(--bg-card), var(--bg-secondary));
      border: 1px solid var(--accent-orange);
      border-radius: 8px;
      padding: 1.5rem;
      margin-top: 1rem;
    }
    .interview-tips h2 { color: var(--accent-orange); }
    li { margin-bottom: 0.5rem; }
  `]
})
export class ParentChildDemoComponent {
  parentMessage = 'Hello from Parent!';
  receivedFromChild = 'Nothing yet';

  receiveMessage(message: string): void {
    this.receivedFromChild = message;
  }
}

