import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: Destructuring, Spread, Slice, Splice                       ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  DESTRUCTURING:                                                              ║
 * ║  - Extract values from arrays/objects into variables                         ║
 * ║  - Clean syntax for unpacking data                                           ║
 * ║                                                                              ║
 * ║  SPREAD OPERATOR (...):                                                      ║
 * ║  - Expand arrays/objects                                                     ║
 * ║  - Copy, merge, pass arguments                                               ║
 * ║                                                                              ║
 * ║  SLICE vs SPLICE:                                                            ║
 * ║  slice: Returns NEW array, doesn't modify original                           ║
 * ║  splice: MODIFIES original array, can add/remove elements                    ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-array-methods-demo',
  template: `
    <div class="demo-container">
      <h1>📦 Destructuring, Spread, Slice, Splice</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>Array Destructuring</h2>
        <pre><code>const [a, b, c] = [1, 2, 3];
// a = 1, b = 2, c = 3

const [first, ...rest] = [1, 2, 3, 4];
// first = 1, rest = [2, 3, 4]

const [x, , z] = [1, 2, 3];  // Skip element
// x = 1, z = 3

const [a = 10] = [];  // Default value
// a = 10</code></pre>
      </section>

      <section class="concept-card">
        <h2>Object Destructuring</h2>
        <pre><code>const {{ '{' }} name, age {{ '}' }} = {{ '{' }} name: 'John', age: 30 {{ '}' }};
// name = 'John', age = 30

const {{ '{' }} name: userName {{ '}' }} = {{ '{' }} name: 'John' {{ '}' }};  // Rename
// userName = 'John'

const {{ '{' }} city = 'Unknown' {{ '}' }} = {{ '{' }}{{ '}' }};  // Default
// city = 'Unknown'

// Nested destructuring
const {{ '{' }} address: {{ '{' }} city {{ '}' }} {{ '}' }} = {{ '{' }} address: {{ '{' }} city: 'NYC' {{ '}' }} {{ '}' }};
// city = 'NYC'</code></pre>
      </section>

      <section class="concept-card">
        <h2>Spread Operator (...)</h2>
        <pre><code>// Copy array
const original = [1, 2, 3];
const copy = [...original];

// Merge arrays
const merged = [...arr1, ...arr2];

// Add elements
const withNew = [...original, 4, 5];

// Copy object
const userCopy = {{ '{' }} ...user {{ '}' }};

// Merge objects (later overwrites earlier)
const merged = {{ '{' }} ...obj1, ...obj2 {{ '}' }};

// Function arguments
Math.max(...[1, 2, 3]);  // Same as Math.max(1, 2, 3)</code></pre>
      </section>

      <section class="concept-card">
        <h2>🔥 Slice vs Splice (Common Interview!)</h2>
        <table class="comparison-table">
          <tr>
            <th>Feature</th>
            <th>slice()</th>
            <th>splice()</th>
          </tr>
          <tr>
            <td>Modifies original?</td>
            <td>❌ No (returns new)</td>
            <td>✅ Yes (mutates)</td>
          </tr>
          <tr>
            <td>Purpose</td>
            <td>Extract portion</td>
            <td>Add/Remove elements</td>
          </tr>
          <tr>
            <td>Returns</td>
            <td>New array (extracted)</td>
            <td>Array of removed items</td>
          </tr>
        </table>
        
        <pre><code>// SLICE - Extract without modifying
const arr = [1, 2, 3, 4, 5];
arr.slice(1, 3);    // [2, 3]
arr.slice(-2);      // [4, 5]
console.log(arr);   // [1, 2, 3, 4, 5] (unchanged!)

// SPLICE - Modify in place
const arr2 = [1, 2, 3, 4, 5];
arr2.splice(2, 1);           // Remove 1 element at index 2
console.log(arr2);           // [1, 2, 4, 5] (changed!)

arr2.splice(2, 0, 'new');    // Insert at index 2
console.log(arr2);           // [1, 2, 'new', 4, 5]</code></pre>
        
        <div class="demo-box">
          <p>Original: <strong>[{{ demoArray.join(', ') }}]</strong></p>
          <button (click)="demoSlice()">slice(1, 3)</button>
          <button (click)="demoSplice()">splice(2, 1)</button>
          <button (click)="resetArray()">Reset</button>
          <p class="result">{{ arrayResult }}</p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Destructuring in function params: fn({{ '{' }} name, age {{ '}' }})</li>
          <li>Spread creates shallow copy - nested objects still referenced!</li>
          <li>slice() is safe (immutable), splice() mutates (use carefully)</li>
          <li>Remember: slice = safe, splice = surgery (cuts into array)</li>
          <li>Rest operator (...rest) collects remaining elements</li>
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
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0;
    }
    .comparison-table th, .comparison-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .comparison-table th { background: var(--bg-secondary); }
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
      margin-bottom: 0.5rem;
    }
    .result {
      margin-top: 0.5rem;
      font-family: 'JetBrains Mono', monospace;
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
export class ArrayMethodsDemoComponent {
  demoArray = [1, 2, 3, 4, 5];
  arrayResult = '';

  demoSlice(): void {
    const result = this.demoArray.slice(1, 3);
    this.arrayResult = `slice(1,3) returned: [${result.join(', ')}]\nOriginal unchanged: [${this.demoArray.join(', ')}]`;
  }

  demoSplice(): void {
    const removed = this.demoArray.splice(2, 1);
    this.arrayResult = `splice(2,1) removed: [${removed.join(', ')}]\nArray NOW: [${this.demoArray.join(', ')}]`;
  }

  resetArray(): void {
    this.demoArray = [1, 2, 3, 4, 5];
    this.arrayResult = 'Array reset!';
  }
}

