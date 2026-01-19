import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: JAVASCRIPT SCOPE                                           ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS SCOPE?                                                              ║
 * ║  - Determines where variables/functions are accessible                       ║
 * ║  - Controls variable visibility and lifetime                                 ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-scope-demo',
  template: `
    <div class="demo-container">
      <h1>🔭 JavaScript Scope</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>Types of Scope</h2>
        <div class="scope-types">
          <div class="scope-type">
            <h4>🌍 Global Scope</h4>
            <p>Accessible everywhere</p>
          </div>
          <div class="scope-type">
            <h4>📦 Function Scope</h4>
            <p>Inside function only (var)</p>
          </div>
          <div class="scope-type">
            <h4>🧱 Block Scope</h4>
            <p>Inside {{ '{' }} {{ '}' }} with let/const</p>
          </div>
          <div class="scope-type">
            <h4>📚 Lexical Scope</h4>
            <p>Inner accesses outer</p>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>var vs let vs const</h2>
        <table class="comparison-table">
          <tr>
            <th>Feature</th>
            <th>var</th>
            <th>let</th>
            <th>const</th>
          </tr>
          <tr>
            <td>Scope</td>
            <td>Function</td>
            <td>Block</td>
            <td>Block</td>
          </tr>
          <tr>
            <td>Hoisting</td>
            <td>Yes (undefined)</td>
            <td>Yes (TDZ)</td>
            <td>Yes (TDZ)</td>
          </tr>
          <tr>
            <td>Re-declare</td>
            <td>✅ Yes</td>
            <td>❌ No</td>
            <td>❌ No</td>
          </tr>
          <tr>
            <td>Re-assign</td>
            <td>✅ Yes</td>
            <td>✅ Yes</td>
            <td>❌ No</td>
          </tr>
        </table>
      </section>

      <!-- Interactive Playground: Scope Types -->
      <section class="concept-card">
        <h2>🧪 Try It: Scope Types</h2>
        <app-code-playground
          title="Understanding Scope"
          [initialCode]="scopeTypesCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Block vs Function Scope -->
      <section class="concept-card">
        <h2>🧪 Try It: Block vs Function Scope</h2>
        <app-code-playground
          title="var vs let/const"
          [initialCode]="blockVsFunctionCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Classic Loop Problem -->
      <section class="concept-card">
        <h2>🔥 Classic Interview: var in loop</h2>
        <p class="warning">This is one of the most asked JavaScript interview questions!</p>
        <app-code-playground
          title="Loop Scope Problem"
          [initialCode]="loopProblemCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Lexical Scope -->
      <section class="concept-card">
        <h2>🧪 Try It: Lexical Scope</h2>
        <app-code-playground
          title="Lexical (Static) Scope"
          [initialCode]="lexicalScopeCode">
        </app-code-playground>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li><strong>var:</strong> Function scoped, hoisted with undefined</li>
          <li><strong>let/const:</strong> Block scoped, hoisted but in TDZ</li>
          <li><strong>TDZ:</strong> Temporal Dead Zone - can't access before declaration</li>
          <li><strong>const:</strong> Doesn't make objects immutable, just the binding</li>
          <li>Always prefer const, use let only when rebinding needed, avoid var</li>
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
    .scope-types {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .scope-type {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }
    .scope-type h4 { margin-bottom: 0.5rem; font-size: 0.9rem; }
    .scope-type p { font-size: 0.8rem; color: var(--text-secondary); }
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    .comparison-table th, .comparison-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: center;
    }
    .comparison-table th { 
      background: var(--bg-secondary); 
      font-size: 0.85rem;
    }
    .comparison-table td { font-size: 0.85rem; }
    .warning {
      background: rgba(245, 158, 11, 0.15);
      border-left: 3px solid var(--accent-orange);
      padding: 0.75rem 1rem;
      border-radius: 0 8px 8px 0;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }
    .interview-tips {
      background: linear-gradient(135deg, var(--bg-card), var(--bg-secondary));
      border: 1px solid var(--accent-orange);
      border-radius: 12px;
      padding: 1.5rem;
    }
    .interview-tips h2 { color: var(--accent-orange); }
    li { margin-bottom: 0.5rem; }
    strong { color: var(--text-primary); }
  `]
})
export class ScopeDemoComponent {

  scopeTypesCode = `// 1. GLOBAL SCOPE - Accessible everywhere
var globalVar = 'I am global';
let globalLet = 'I am also global';

function showGlobal() {
  console.log('Inside function:', globalVar);
}
showGlobal();
console.log('Outside function:', globalVar);

// 2. FUNCTION SCOPE - Only inside the function
function myFunction() {
  var functionScoped = 'I exist only in this function';
  console.log('Inside:', functionScoped);
}
myFunction();
// console.log(functionScoped); // ReferenceError!

// 3. BLOCK SCOPE - Only inside { }
if (true) {
  let blockLet = 'I am block scoped';
  const blockConst = 'Me too!';
  var notBlockScoped = 'I escape the block!';
  console.log('Inside block:', blockLet);
}
// console.log(blockLet); // ReferenceError!
console.log('var escapes:', notBlockScoped); // Works!`;

  blockVsFunctionCode = `// var is FUNCTION scoped
function varExample() {
  if (true) {
    var x = 'I am var';
  }
  console.log('var outside if:', x); // Works! var escapes block
}
varExample();

// let/const are BLOCK scoped
function letExample() {
  if (true) {
    let y = 'I am let';
    const z = 'I am const';
    console.log('Inside block:', y, z);
  }
  // console.log(y); // ReferenceError! let doesn't escape
}
letExample();

// Re-declaration
var a = 1;
var a = 2;  // OK with var
console.log('var re-declared:', a);

let b = 1;
// let b = 2; // SyntaxError! Can't re-declare let

// const must be initialized
const c = 'immutable binding';
// c = 'new value'; // TypeError! Can't reassign const

// But const objects can be mutated!
const obj = { name: 'John' };
obj.name = 'Jane';  // This works!
console.log('const object mutated:', obj);`;

  loopProblemCode = `// CLASSIC INTERVIEW QUESTION: var in loop

console.log('=== Problem with var ===');
const varResults = [];

for (var i = 0; i < 3; i++) {
  // All callbacks share the SAME 'i' variable
  setTimeout(() => {
    varResults.push(i);
  }, 10);
}

setTimeout(() => {
  console.log('var results:', varResults);
  console.log('Expected: [0, 1, 2]');
  console.log('Got: [3, 3, 3] - All same!');
  console.log('Why? var is function-scoped, one shared i');
}, 50);

// SOLUTION with let
console.log('\\n=== Solution with let ===');
const letResults = [];

for (let j = 0; j < 3; j++) {
  // Each iteration gets its OWN 'j' variable
  setTimeout(() => {
    letResults.push(j);
  }, 10);
}

setTimeout(() => {
  console.log('let results:', letResults);
  console.log('Correct! Each iteration has own binding');
}, 100);`;

  lexicalScopeCode = `// LEXICAL SCOPE - Scope determined at write time, not runtime

function outer() {
  const outerVar = 'I am from outer';
  
  function inner() {
    const innerVar = 'I am from inner';
    console.log('inner can access outerVar:', outerVar);  // ✅
    
    function deepInner() {
      console.log('deepInner can access outerVar:', outerVar);  // ✅
      console.log('deepInner can access innerVar:', innerVar);  // ✅
    }
    deepInner();
  }
  
  inner();
  // console.log(innerVar); // ❌ ReferenceError - can't go inward!
}

outer();

// Scope Chain Example
const global = 'global';

function first() {
  const firstVar = 'first';
  
  function second() {
    const secondVar = 'second';
    
    // Scope chain: second -> first -> global
    console.log('\\nScope Chain Demo:');
    console.log('global:', global);
    console.log('firstVar:', firstVar);
    console.log('secondVar:', secondVar);
  }
  second();
}
first();`;
}
