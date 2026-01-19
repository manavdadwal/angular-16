import { Component, Output, EventEmitter } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  CHILD COMPONENT WITH @Output()                                              ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  @Output() sends data to parent using EventEmitter                           ║
 * ║                                                                              ║
 * ║  Steps:                                                                      ║
 * ║  1. Create EventEmitter with @Output() decorator                             ║
 * ║  2. Call .emit(value) to send data                                           ║
 * ║  3. Parent listens with (eventName)="handler($event)"                        ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-child-output',
  template: `
    <div class="child-card">
      <h3>👶 Child Component (Emits @Output)</h3>
      <input 
        [(ngModel)]="childMessage" 
        placeholder="Type message to send to parent..."
      >
      <button (click)="sendToParent()">Send to Parent</button>
    </div>
  `,
  styles: [`
    .child-card {
      background: var(--bg-card);
      border: 2px solid var(--accent-purple);
      border-radius: 8px;
      padding: 1.5rem;
      margin: 0.5rem 0;
    }
    h3 { color: var(--accent-purple); margin-bottom: 1rem; }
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
      background: var(--accent-purple);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
    }
  `]
})
export class ChildOutputComponent {
  // TODO: Create EventEmitter to send data to parent
  @Output() messageEvent = new EventEmitter<string>();
  
  childMessage = '';

  sendToParent(): void {
    // TODO: Emit the message to parent
    this.messageEvent.emit(this.childMessage);
    this.childMessage = ''; // Clear after sending
  }
}

