import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: JAVASCRIPT HOISTING                                        ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS HOISTING?                                                           ║
 * ║  - JavaScript moves declarations to top of scope during compilation          ║
 * ║  - Only declarations are hoisted, NOT initializations                        ║
 * ║                                                                              ║
 * ║  var HOISTING:                                                               ║
 * ║  - Declaration hoisted, initialized as undefined                             ║
 * ║                                                                              ║
 * ║  let/const HOISTING:                                                         ║
 * ║  - Declaration hoisted, but in Temporal Dead Zone (TDZ)                      ║
 * ║  - Cannot access before declaration (ReferenceError)                         ║
 * ║                                                                              ║
 * ║  FUNCTION HOISTING:                                                          ║
 * ║  - Function declarations: Fully hoisted (can call before declaration)        ║
 * ║  - Function expressions: Only variable hoisted (not the function)            ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-hoisting-demo',
  template: `
    <div class="demo-container">
      <h1>⬆️ JavaScript Hoisting</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>var Hoisting</h2>
        <pre><code>console.log(x);  // undefined (not error!)
var x = 5;
console.log(x);  // 5

// JavaScript interprets as:
var x;           // Declaration hoisted
console.log(x);  // undefined
x = 5;           // Initialization stays in place
console.log(x);  // 5</code></pre>
      </section>

      <section class="concept-card">
        <h2>let/const - Temporal Dead Zone (TDZ)</h2>
        <pre><code>console.log(y);  // ❌ ReferenceError!
let y = 5;

console.log(z);  // ❌ ReferenceError!
const z = 10;

// let/const ARE hoisted, but in TDZ until declaration
// TDZ = time between entering scope and declaration</code></pre>
        
        <div class="tdz-diagram">
          <div class="tdz-zone">
            <span>TDZ (can't access)</span>
          </div>
          <div class="declaration">
            <code>let x = 5;</code>
          </div>
          <div class="safe-zone">
            <span>Safe to use x</span>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Function Hoisting</h2>
        <pre><code>// Function Declaration - FULLY hoisted ✅
sayHello();  // Works! "Hello"

function sayHello() {{ '{' }}
  console.log('Hello');
{{ '}' }}

// Function Expression - Only var hoisted ❌
sayBye();  // ❌ TypeError: sayBye is not a function

var sayBye = function() {{ '{' }}
  console.log('Bye');
{{ '}' }};

// Arrow Function - Same as function expression
greet();  // ❌ ReferenceError (let in TDZ)

const greet = () => console.log('Hi');</code></pre>
      </section>

      <section class="concept-card">
        <h2>🔥 Classic Interview Question</h2>
        <pre><code>var a = 1;

function test() {{ '{' }}
  console.log(a);  // What's the output?
  var a = 2;
  console.log(a);
{{ '}' }}

test();

// Output: undefined, 2
// Why? Local 'var a' is hoisted inside function!

// JavaScript sees it as:
function test() {{ '{' }}
  var a;           // Hoisted to top of function
  console.log(a);  // undefined
  a = 2;
  console.log(a);  // 2
{{ '}' }}</code></pre>
        
        <div class="demo-box">
          <button (click)="runHoistingDemo()">Run Demo</button>
          <p class="result">{{ hoistingResult }}</p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>var: Hoisted with value undefined</li>
          <li>let/const: Hoisted but in TDZ - cannot access</li>
          <li>Function declarations: Fully hoisted (both name and body)</li>
          <li>Function expressions: Only variable hoisted, not the function</li>
          <li>Best practice: Declare variables at top, use const/let over var</li>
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
    .tdz-diagram {
      display: flex;
      flex-direction: column;
      margin-top: 1rem;
    }
    .tdz-zone {
      background: rgba(248, 81, 73, 0.3);
      border: 1px dashed var(--accent-red);
      padding: 1rem;
      text-align: center;
      color: var(--accent-red);
    }
    .declaration {
      background: var(--accent-blue);
      color: white;
      padding: 0.5rem;
      text-align: center;
    }
    .safe-zone {
      background: rgba(63, 185, 80, 0.3);
      border: 1px dashed var(--accent-green);
      padding: 1rem;
      text-align: center;
      color: var(--accent-green);
    }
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
    }
    .result {
      margin-top: 0.5rem;
      font-family: 'JetBrains Mono', monospace;
      white-space: pre-line;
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
export class HoistingDemoComponent {
  hoistingResult = '';

  runHoistingDemo(): void {
    // Simulate the hoisting behavior
    var a: any = 1;
    
    const test = () => {
      // In real code, var a would be hoisted here
      // @ts-ignore - intentionally showing var hoisting
      var localA: any; // Hoisted declaration
      const result1 = localA; // undefined
      localA = 2;
      const result2 = localA; // 2
      return { result1, result2 };
    };
    
    const { result1, result2 } = test();
    this.hoistingResult = `First console.log(a): ${result1}\nSecond console.log(a): ${result2}`;
  }
}

