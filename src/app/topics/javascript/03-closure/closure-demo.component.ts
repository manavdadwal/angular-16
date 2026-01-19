import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: JAVASCRIPT CLOSURE                                         ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS A CLOSURE?                                                          ║
 * ║  - Function that remembers its lexical scope even when executed outside it   ║
 * ║  - Inner function has access to outer function's variables                   ║
 * ║  - Variables are "closed over" - kept alive after outer function returns     ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-closure-demo',
  template: `
    <div class="demo-container">
      <h1>🔒 JavaScript Closure</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>What is a Closure?</h2>
        <p>A closure is a function that has access to variables from its outer 
           (enclosing) scope, even after the outer function has returned.</p>
      </section>

      <!-- Interactive Playground: Basic Closure -->
      <section class="concept-card">
        <h2>🧪 Try It: Basic Closure</h2>
        <app-code-playground
          title="Basic Closure Example"
          [initialCode]="closureBasicCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Counter with Private State -->
      <section class="concept-card">
        <h2>🧪 Try It: Private Variables (Counter)</h2>
        <app-code-playground
          title="Counter with Closure"
          [initialCode]="counterCode">
        </app-code-playground>
        
        <div class="demo-box">
          <p>Live Demo Counter: <strong>{{ counterValue }}</strong></p>
          <button (click)="incrementCounter()">Increment</button>
          <button (click)="decrementCounter()">Decrement</button>
          <button (click)="resetCounter()">Reset</button>
        </div>
      </section>

      <!-- Interactive Playground: Function Factory -->
      <section class="concept-card">
        <h2>🧪 Try It: Function Factory</h2>
        <app-code-playground
          title="Multiplier Factory"
          [initialCode]="factoryCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Classic Interview Question -->
      <section class="concept-card">
        <h2>🔥 Classic Interview Question</h2>
        <p class="warning">Try both versions and see the difference!</p>
        
        <app-code-playground
          title="Loop Problem with var"
          [initialCode]="loopProblemCode">
        </app-code-playground>
        
        <app-code-playground
          title="Fixed with let (block scope)"
          [initialCode]="loopFixedCode">
        </app-code-playground>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Every function in JS creates a closure</li>
          <li>Closures "close over" variables, not values (they reference the variable)</li>
          <li>Common pitfall: closures in loops with var</li>
          <li>Module pattern uses closures for private state</li>
          <li>Memory consideration: closed-over variables aren't garbage collected</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 900px; }
    h1 { margin-bottom: 0.5rem; }
    .tag.javascript { background: linear-gradient(135deg, #f59e0b, #d97706); color: black; }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-orange); margin-bottom: 0.75rem; }
    .warning {
      background: rgba(245, 158, 11, 0.15);
      border-left: 3px solid var(--accent-orange);
      padding: 0.75rem 1rem;
      border-radius: 0 8px 8px 0;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }
    .demo-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
    }
    button {
      background: var(--accent-orange);
      color: black;
      font-weight: 600;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      margin-right: 0.5rem;
      transition: all 0.15s ease;
    }
    button:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
    }
    .interview-tips {
      background: linear-gradient(135deg, var(--bg-card), var(--bg-secondary));
      border: 1px solid var(--accent-orange);
      border-radius: 12px;
      padding: 1.5rem;
    }
    .interview-tips h2 { color: var(--accent-orange); }
    li { margin-bottom: 0.5rem; }
  `]
})
export class ClosureDemoComponent {
  counterValue = 0;

  // Code examples for playgrounds
  closureBasicCode = `// Basic Closure Example
function outer() {
  const secret = 'I am private';  // Outer scope variable
  
  return function inner() {
    return secret;  // Inner function can access outer's variable
  };
}

const fn = outer();  // outer() returns inner function
console.log(fn());   // Logs: 'I am private'

// The 'secret' variable is "closed over"
// It remains accessible even after outer() has returned!`;

  counterCode = `// Counter with Private State using Closure
function createCounter() {
  let count = 0;  // Private variable - cannot be accessed directly!
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

const counter = createCounter();
console.log('Initial:', counter.getCount());
console.log('After increment:', counter.increment());
console.log('After increment:', counter.increment());
console.log('After decrement:', counter.decrement());
console.log('Final count:', counter.getCount());

// Try to access count directly - it's private!
// console.log(count); // ReferenceError!`;

  factoryCode = `// Function Factory Pattern
function multiplyBy(factor) {
  // 'factor' is closed over by the returned function
  return function(number) {
    return number * factor;
  };
}

// Create specialized functions
const double = multiplyBy(2);
const triple = multiplyBy(3);
const times10 = multiplyBy(10);

console.log('double(5):', double(5));   // 10
console.log('triple(5):', triple(5));   // 15
console.log('times10(5):', times10(5)); // 50

// Each function "remembers" its own factor!
console.log('double(100):', double(100)); // 200`;

  loopProblemCode = `// PROBLEM: var in loop with setTimeout
// What do you expect? 1, 2, 3?

const results = [];

for (var i = 1; i <= 3; i++) {
  // This creates a closure, but 'i' is shared!
  setTimeout(function() {
    results.push(i);
  }, 10);
}

// Wait for all timeouts to complete
setTimeout(() => {
  console.log('Results:', results);
  console.log('Expected: 1, 2, 3');
  console.log('Got: 4, 4, 4 - All the same!');
  console.log('Why? var is function-scoped, all closures share same i');
}, 100);`;

  loopFixedCode = `// SOLUTION: Use let (block scope)
const results = [];

for (let i = 1; i <= 3; i++) {
  // 'let' creates a new binding for each iteration!
  setTimeout(function() {
    results.push(i);
  }, 10);
}

// Wait for all timeouts to complete
setTimeout(() => {
  console.log('Results:', results);
  console.log('Each iteration has its own i!');
}, 100);

// Alternative fix with IIFE:
// for (var i = 1; i <= 3; i++) {
//   (function(j) {
//     setTimeout(() => console.log(j), 10);
//   })(i);
// }`;

  // Counter logic
  private counter = this.createCounter();

  private createCounter() {
    let count = 0;
    return {
      increment: () => ++count,
      decrement: () => --count,
      reset: () => count = 0
    };
  }

  incrementCounter(): void {
    this.counterValue = this.counter.increment();
  }

  decrementCounter(): void {
    this.counterValue = this.counter.decrement();
  }

  resetCounter(): void {
    this.counter.reset();
    this.counterValue = 0;
  }
}
