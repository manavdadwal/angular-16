import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: ANGULAR PIPE                                               ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS A PIPE?                                                             ║
 * ║  - Transforms data in templates                                              ║
 * ║  - Used with pipe operator |                                                 ║
 * ║  - Can be chained: value | pipe1 | pipe2                                     ║
 * ║                                                                              ║
 * ║  BUILT-IN PIPES:                                                             ║
 * ║  - date, currency, number, percent, uppercase, lowercase, titlecase         ║
 * ║  - json, slice, async, keyvalue                                              ║
 * ║                                                                              ║
 * ║  PURE vs IMPURE PIPES:                                                       ║
 * ║  - Pure (default): Only runs when input reference changes                    ║
 * ║  - Impure: Runs on every change detection cycle (expensive!)                 ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-pipe-demo',
  template: `
    <div class="demo-container">
      <h1>🔄 Pipe</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>Built-in Pipes</h2>
        
        <div class="example-box">
          <table>
            <tr>
              <td>date</td>
              <td>{{ today | date:'fullDate' }}</td>
            </tr>
            <tr>
              <td>currency</td>
              <td>{{ price | currency:'USD':'symbol' }}</td>
            </tr>
            <tr>
              <td>uppercase</td>
              <td>{{ 'hello world' | uppercase }}</td>
            </tr>
            <tr>
              <td>json</td>
              <td>{{ user | json }}</td>
            </tr>
            <tr>
              <td>slice</td>
              <td>{{ 'Angular Pipe' | slice:0:7 }}</td>
            </tr>
          </table>
        </div>
      </section>

      <section class="concept-card">
        <h2>Custom Pipe Examples</h2>
        
        <div class="example-box">
          <p><strong>Reverse Pipe:</strong> {{ 'Hello Angular' | reverse }}</p>
          <p><strong>Exponential Pipe:</strong> {{ 2 | exponential:10 }}</p>
        </div>
      </section>

      <section class="concept-card">
        <h2>Pure vs Impure</h2>
        <div class="comparison">
          <div class="pure">
            <h4>Pure Pipe (default)</h4>
            <code>@Pipe({{ '{' }} pure: true {{ '}' }})</code>
            <ul>
              <li>Executes only when input changes</li>
              <li>Better performance</li>
              <li>Doesn't detect object mutations</li>
            </ul>
          </div>
          <div class="impure">
            <h4>Impure Pipe</h4>
            <code>@Pipe({{ '{' }} pure: false {{ '}' }})</code>
            <ul>
              <li>Runs on every change detection</li>
              <li>Can detect array/object mutations</li>
              <li>Use sparingly - performance cost!</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>async pipe automatically subscribes and unsubscribes from Observables</li>
          <li>Pipes should be stateless and side-effect free</li>
          <li>Custom pipes must implement PipeTransform interface</li>
          <li>Know when to use pure vs impure pipes</li>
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
    table { width: 100%; border-collapse: collapse; }
    td { padding: 0.5rem; border-bottom: 1px solid var(--border-color); }
    td:first-child { 
      color: var(--accent-green); 
      font-family: 'JetBrains Mono', monospace;
      width: 100px;
    }
    .comparison { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
    .pure, .impure { 
      background: var(--bg-secondary); 
      padding: 1rem; 
      border-radius: 6px; 
    }
    .pure { border-left: 3px solid var(--accent-green); }
    .impure { border-left: 3px solid var(--accent-orange); }
    code { 
      display: block; 
      background: var(--bg-primary); 
      padding: 0.5rem; 
      border-radius: 4px; 
      margin: 0.5rem 0;
      font-size: 0.875rem;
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
export class PipeDemoComponent {
  today = new Date();
  price = 199.99;
  user = { name: 'John', role: 'Developer' };
}

