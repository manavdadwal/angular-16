import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  CHILD COMPONENT WITH @Input()                                               ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  @Input() receives data from parent component                                ║
 * ║                                                                              ║
 * ║  Ways to intercept @Input changes:                                           ║
 * ║  1. Input with setter: set message(val) { ... }                              ║
 * ║  2. ngOnChanges lifecycle hook                                               ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-child-input',
  template: `
    <div class="child-card">
      <h3>👶 Child Component (Receives @Input)</h3>
      <div class="received-data">
        <p><strong>Received from Parent:</strong></p>
        <p class="message">{{ message }}</p>
      </div>
      <p class="change-count">Input changed {{ changeCount }} times</p>
    </div>
  `,
  styles: [`
    .child-card {
      background: var(--bg-card);
      border: 2px solid var(--accent-green);
      border-radius: 8px;
      padding: 1.5rem;
      margin: 0.5rem 0;
    }
    h3 { color: var(--accent-green); margin-bottom: 1rem; }
    .received-data {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
    }
    .message { color: var(--accent-blue); font-size: 1.25rem; }
    .change-count { color: var(--text-secondary); font-size: 0.875rem; margin-top: 0.5rem; }
  `]
})
export class ChildInputComponent implements OnChanges {
  // TODO: Receive data from parent using @Input
  @Input() message = '';
  
  changeCount = 0;

  // Method 2: Using ngOnChanges lifecycle hook
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['message']) {
      this.changeCount++;
      console.log('Input changed:', changes['message'].currentValue);
    }
  }
}

