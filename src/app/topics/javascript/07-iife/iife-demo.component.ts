import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: IIFE (Immediately Invoked Function Expression)             ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS IIFE?                                                               ║
 * ║  - Function that runs immediately after being defined                        ║
 * ║  - Creates its own scope (avoid polluting global scope)                      ║
 * ║  - Pattern: (function() { ... })()                                           ║
 * ║                                                                              ║
 * ║  WHY USE IIFE?                                                               ║
 * ║  1. Avoid polluting global namespace                                         ║
 * ║  2. Create private scope                                                     ║
 * ║  3. Module pattern (before ES6 modules)                                      ║
 * ║  4. Execute async code at top level                                          ║
 * ║                                                                              ║
 * ║  LESS COMMON NOW:                                                            ║
 * ║  - ES6 modules provide better encapsulation                                  ║
 * ║  - let/const provide block scope                                             ║
 * ║  - But still useful in some scenarios                                        ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-iife-demo',
  template: `
    <div class="demo-container">
      <h1>🚀 IIFE (Immediately Invoked Function Expression)</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>IIFE Syntax</h2>
        <pre><code>// Standard IIFE
(function() {{ '{' }}
  console.log('I run immediately!');
{{ '}' }})();

// Arrow function IIFE
(() => {{ '{' }}
  console.log('Arrow IIFE!');
{{ '}' }})();

// With parameters
(function(name) {{ '{' }}
  console.log('Hello, ' + name);
{{ '}' }})('World');

// Named IIFE (for recursion/debugging)
(function myIIFE() {{ '{' }}
  console.log('Named IIFE');
{{ '}' }})();</code></pre>
      </section>

      <section class="concept-card">
        <h2>Use Case 1: Avoid Global Pollution</h2>
        <pre><code>// Without IIFE - pollutes global scope
var counter = 0;
function increment() {{ '{' }} counter++; {{ '}' }}
// 'counter' and 'increment' are now global! 😱

// With IIFE - private scope
(function() {{ '{' }}
  var counter = 0;
  function increment() {{ '{' }} counter++; {{ '}' }}
  // 'counter' and 'increment' stay private ✅
{{ '}' }})();</code></pre>
      </section>

      <section class="concept-card">
        <h2>Use Case 2: Module Pattern</h2>
        <pre><code>const Calculator = (function() {{ '{' }}
  // Private variables
  let result = 0;
  
  // Private function
  function validate(n) {{ '{' }}
    return typeof n === 'number';
  {{ '}' }}
  
  // Public API (returned object)
  return {{ '{' }}
    add: function(n) {{ '{' }}
      if (validate(n)) result += n;
      return this;
    {{ '}' }},
    subtract: function(n) {{ '{' }}
      if (validate(n)) result -= n;
      return this;
    {{ '}' }},
    getResult: function() {{ '{' }}
      return result;
    {{ '}' }}
  {{ '}' }};
{{ '}' }})();

Calculator.add(5).add(3).subtract(2).getResult(); // 6</code></pre>
        
        <div class="demo-box">
          <p>Calculator Result: <strong>{{ calcResult }}</strong></p>
          <button (click)="calcAdd(5)">Add 5</button>
          <button (click)="calcSubtract(2)">Subtract 2</button>
          <button (click)="calcReset()">Reset</button>
        </div>
      </section>

      <section class="concept-card">
        <h2>Use Case 3: Fix Closure in Loops</h2>
        <pre><code>// Problem with var in loop
for (var i = 0; i < 3; i++) {{ '{' }}
  setTimeout(() => console.log(i), 100);
{{ '}' }}
// Output: 3, 3, 3

// Fixed with IIFE
for (var i = 0; i < 3; i++) {{ '{' }}
  (function(j) {{ '{' }}
    setTimeout(() => console.log(j), 100);
  {{ '}' }})(i);
{{ '}' }}
// Output: 0, 1, 2 ✅</code></pre>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>IIFE = Function Expression + Immediate Invocation</li>
          <li>The wrapping () makes it an expression, not a declaration</li>
          <li>Was essential before ES6 modules for encapsulation</li>
          <li>Still useful for one-time initialization code</li>
          <li>Modern alternative: ES6 modules with import/export</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 800px; }
    h1 { margin-bottom: 0.5rem; font-size: 1.5rem; }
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
export class IifeDemoComponent {
  calcResult = 0;

  calcAdd(n: number): void {
    this.calcResult += n;
  }

  calcSubtract(n: number): void {
    this.calcResult -= n;
  }

  calcReset(): void {
    this.calcResult = 0;
  }
}

