import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: DATA BINDING                                               ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  FOUR TYPES OF DATA BINDING:                                                 ║
 * ║                                                                              ║
 * ║  1. INTERPOLATION {{ }}                                                      ║
 * ║     - One-way: Component → Template                                          ║
 * ║     - {{ expression }}                                                       ║
 * ║                                                                              ║
 * ║  2. PROPERTY BINDING [ ]                                                     ║
 * ║     - One-way: Component → Template                                          ║
 * ║     - [property]="expression"                                                ║
 * ║                                                                              ║
 * ║  3. EVENT BINDING ( )                                                        ║
 * ║     - One-way: Template → Component                                          ║
 * ║     - (event)="handler($event)"                                              ║
 * ║                                                                              ║
 * ║  4. TWO-WAY BINDING [( )]                                                    ║
 * ║     - Two-way: Component ↔ Template                                          ║
 * ║     - [(ngModel)]="property" (banana in a box syntax)                        ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-data-binding-demo',
  template: `
    <div class="demo-container">
      <h1>🔗 Data Binding</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>1. Interpolation {{ '{{' }} {{ '}}' }}</h2>
        <p class="direction">Direction: Component → Template (one-way)</p>
        
        <div class="example-box">
          <p>User: <strong>{{ username }}</strong></p>
          <p>Calculation: <strong>{{ 5 + 10 }}</strong></p>
          <p>Method call: <strong>{{ getGreeting() }}</strong></p>
        </div>
      </section>

      <section class="concept-card">
        <h2>2. Property Binding [ ]</h2>
        <p class="direction">Direction: Component → Template (one-way)</p>
        
        <div class="example-box">
          <button [disabled]="isDisabled">I'm {{ isDisabled ? 'disabled' : 'enabled' }}</button>
          <button (click)="isDisabled = !isDisabled">Toggle</button>
          <img [src]="imageUrl" [alt]="imageAlt" width="100">
        </div>
      </section>

      <section class="concept-card">
        <h2>3. Event Binding ( )</h2>
        <p class="direction">Direction: Template → Component (one-way)</p>
        
        <div class="example-box">
          <button (click)="onClick()">Click Me</button>
          <input (keyup)="onKeyUp($event)" placeholder="Type something...">
          <p>Last event: {{ lastEvent }}</p>
        </div>
      </section>

      <section class="concept-card">
        <h2>4. Two-Way Binding [( )]</h2>
        <p class="direction">Direction: Component ↔ Template (two-way)</p>
        
        <div class="example-box">
          <input [(ngModel)]="twoWayValue" placeholder="Type here...">
          <p>Value: <strong>{{ twoWayValue }}</strong></p>
          <p class="info">Note: Requires FormsModule to use ngModel</p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>[(ngModel)] is shorthand for [ngModel]="x" (ngModelChange)="x = $event"</li>
          <li>Property binding vs attribute binding: [src] vs [attr.data-custom]</li>
          <li>Use property binding for dynamic values, interpolation for strings</li>
          <li>Event binding can access $event object for native DOM events</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 800px; }
    h1 { margin-bottom: 0.5rem; }
    .direction { 
      color: var(--accent-purple); 
      font-size: 0.875rem;
      margin-bottom: 0.5rem;
    }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.25rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    button {
      background: var(--accent-blue);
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
    input {
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      padding: 0.5rem;
      border-radius: 4px;
      color: var(--text-primary);
      margin: 0.5rem 0;
    }
    img { display: block; margin-top: 0.5rem; border-radius: 4px; }
    .info { color: var(--text-secondary); font-size: 0.75rem; }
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
export class DataBindingDemoComponent {
  // Interpolation
  username = 'Angular Developer';
  
  // Property Binding
  isDisabled = false;
  imageUrl = 'https://angular.io/assets/images/logos/angular/angular.svg';
  imageAlt = 'Angular Logo';
  
  // Event Binding
  lastEvent = 'None yet';
  
  // Two-Way Binding
  twoWayValue = '';

  getGreeting(): string {
    return `Hello, ${this.username}!`;
  }

  onClick(): void {
    this.lastEvent = 'Button clicked!';
  }

  onKeyUp(event: KeyboardEvent): void {
    this.lastEvent = `Key pressed: ${event.key}`;
  }
}

