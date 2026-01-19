import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: ANGULAR DIRECTIVE                                          ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  THREE TYPES OF DIRECTIVES:                                                  ║
 * ║                                                                              ║
 * ║  1. COMPONENT DIRECTIVE (most common)                                        ║
 * ║     - Has its own template                                                   ║
 * ║     - @Component decorator                                                   ║
 * ║                                                                              ║
 * ║  2. STRUCTURAL DIRECTIVE (modifies DOM structure)                            ║
 * ║     - *ngIf, *ngFor, *ngSwitch                                               ║
 * ║     - Uses asterisk (*) prefix                                               ║
 * ║     - Can add/remove elements from DOM                                       ║
 * ║                                                                              ║
 * ║  3. ATTRIBUTE DIRECTIVE (modifies element appearance/behavior)               ║
 * ║     - ngClass, ngStyle                                                       ║
 * ║     - Custom: appHighlight, appTooltip                                       ║
 * ║     - @Directive decorator                                                   ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-directive-demo',
  template: `
    <div class="demo-container">
      <h1>🎯 Directive</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>1. Structural Directives (Built-in)</h2>
        <p>Modify DOM structure - add/remove elements</p>
        
        <div class="example-box">
          <h4>*ngIf Example:</h4>
          <button (click)="showElement = !showElement">Toggle Element</button>
          <p *ngIf="showElement" class="highlight-box">I am conditionally rendered!</p>
          
          <h4>*ngFor Example:</h4>
          <ul>
            <li *ngFor="let item of items; let i = index">
              {{ i + 1 }}. {{ item }}
            </li>
          </ul>
        </div>
      </section>

      <section class="concept-card">
        <h2>2. Attribute Directive (Custom)</h2>
        <p>Modify element appearance/behavior without changing structure</p>
        
        <div class="example-box">
          <p appHighlight>Hover over me - I use custom appHighlight directive!</p>
          <p appHighlight highlightColor="var(--accent-purple)">
            Custom color highlight
          </p>
        </div>
      </section>

      <section class="concept-card">
        <h2>3. Custom Structural Directive</h2>
        <div class="example-box">
          <p *appStructuralDemo="showCustom">
            I'm rendered by a custom structural directive!
          </p>
          <button (click)="showCustom = !showCustom">Toggle Custom Directive</button>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Structural directives use TemplateRef & ViewContainerRef</li>
          <li>The asterisk (*) is syntactic sugar for ng-template</li>
          <li>Attribute directives use ElementRef & Renderer2</li>
          <li>Never use more than one structural directive on same element</li>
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
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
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
      margin: 0.5rem 0;
    }
    .highlight-box {
      background: var(--accent-green);
      padding: 0.5rem;
      border-radius: 4px;
      color: black;
    }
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
export class DirectiveDemoComponent {
  showElement = true;
  showCustom = true;
  items = ['Angular', 'React', 'Vue', 'Svelte'];
}

