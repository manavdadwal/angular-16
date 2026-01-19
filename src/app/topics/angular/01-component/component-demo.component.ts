import { Component, OnInit, OnDestroy } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: ANGULAR COMPONENT                                          ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS A COMPONENT?                                                        ║
 * ║  - Building block of Angular apps                                            ║
 * ║  - Class with @Component decorator                                           ║
 * ║  - Has template (HTML), styles (CSS), and logic (TypeScript)                 ║
 * ║                                                                              ║
 * ║  KEY CONCEPTS TO EXPLAIN:                                                    ║
 * ║  1. @Component decorator metadata (selector, template, styles)               ║
 * ║  2. Component lifecycle hooks (ngOnInit, ngOnDestroy, etc.)                  ║
 * ║  3. Component tree structure                                                 ║
 * ║  4. Encapsulation (ViewEncapsulation)                                        ║
 * ║                                                                              ║
 * ║  LIFECYCLE HOOKS ORDER:                                                      ║
 * ║  constructor → ngOnChanges → ngOnInit → ngDoCheck → ngAfterContentInit →     ║
 * ║  ngAfterContentChecked → ngAfterViewInit → ngAfterViewChecked → ngOnDestroy  ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-component-demo',
  template: `
    <div class="demo-container">
      <h1>📦 Component</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>What is a Component?</h2>
        <p>A component is the fundamental building block of Angular applications. 
           It combines template (HTML), styles (CSS), and logic (TypeScript) into a reusable unit.</p>
        
        <div class="code-example">
          <h3>Key Parts of @Component Decorator:</h3>
          <ul>
            <li><code>selector</code>: HTML tag name to use this component</li>
            <li><code>template/templateUrl</code>: Component's HTML</li>
            <li><code>styles/styleUrls</code>: Component's CSS</li>
            <li><code>providers</code>: Services available to this component</li>
          </ul>
        </div>
      </section>

      <section class="concept-card">
        <h2>Lifecycle Hooks Demo</h2>
        <p>Current count: <strong>{{ count }}</strong></p>
        <button (click)="increment()">Increment</button>
        <p class="info">Check console for lifecycle logs</p>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Know the difference between constructor and ngOnInit</li>
          <li>Explain why ngOnDestroy is important (cleanup subscriptions)</li>
          <li>Understand ViewEncapsulation modes: Emulated, None, ShadowDom</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 800px; }
    h1 { margin-bottom: 0.5rem; }
    .tag { margin-bottom: 1.5rem; display: inline-block; }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 1rem; }
    .code-example {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    code { 
      background: var(--bg-primary); 
      padding: 0.2rem 0.4rem; 
      border-radius: 4px;
      color: var(--accent-green);
    }
    button {
      background: var(--accent-blue);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      margin: 0.5rem 0;
    }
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
export class ComponentDemoComponent implements OnInit, OnDestroy {
  count = 0;

  constructor() {
    // TODO: Add console.log to demonstrate constructor runs first
    console.log('1. Constructor called - Component instance created');
  }

  ngOnInit(): void {
    // TODO: Demonstrate ngOnInit - called after constructor
    // This is where you fetch initial data, set up subscriptions
    console.log('2. ngOnInit called - Component initialized');
  }

  ngOnDestroy(): void {
    // TODO: Clean up subscriptions, event listeners, timers
    console.log('ngOnDestroy called - Component being destroyed');
  }

  increment(): void {
    this.count++;
  }
}

