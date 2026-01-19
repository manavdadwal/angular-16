import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: JAVASCRIPT PROTOTYPE                                       ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS PROTOTYPE?                                                          ║
 * ║  - Mechanism for inheritance in JavaScript                                   ║
 * ║  - Every object has a [[Prototype]] (internal link to another object)        ║
 * ║  - When property not found, JS looks up the prototype chain                  ║
 * ║                                                                              ║
 * ║  KEY CONCEPTS:                                                               ║
 * ║                                                                              ║
 * ║  __proto__: Object's prototype (link to parent)                              ║
 * ║  .prototype: Property on constructor functions (shared methods)              ║
 * ║                                                                              ║
 * ║  PROTOTYPE CHAIN:                                                            ║
 * ║  object → object.__proto__ → ... → Object.prototype → null                   ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-prototype-demo',
  template: `
    <div class="demo-container">
      <h1>🧬 JavaScript Prototype</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>Prototype Chain</h2>
        <div class="chain-diagram">
          <div class="chain-item">myObj</div>
          <div class="chain-arrow">↓ __proto__</div>
          <div class="chain-item">Parent.prototype</div>
          <div class="chain-arrow">↓ __proto__</div>
          <div class="chain-item">Object.prototype</div>
          <div class="chain-arrow">↓ __proto__</div>
          <div class="chain-item end">null</div>
        </div>
      </section>

      <section class="concept-card">
        <h2>__proto__ vs .prototype</h2>
        <table class="comparison-table">
          <tr>
            <th>__proto__</th>
            <th>.prototype</th>
          </tr>
          <tr>
            <td>Exists on every object</td>
            <td>Only on functions</td>
          </tr>
          <tr>
            <td>Points to parent object</td>
            <td>Used when function called with 'new'</td>
          </tr>
          <tr>
            <td>obj.__proto__</td>
            <td>Constructor.prototype</td>
          </tr>
        </table>
      </section>

      <section class="concept-card">
        <h2>Constructor Function + Prototype</h2>
        <pre><code>// Constructor function
function Person(name) {{ '{' }}
  this.name = name;  // Instance property
{{ '}' }}

// Shared method via prototype
Person.prototype.greet = function() {{ '{' }}
  return 'Hello, ' + this.name;
{{ '}' }};

const john = new Person('John');
const jane = new Person('Jane');

john.greet();  // 'Hello, John'
jane.greet();  // 'Hello, Jane'

// Both share same greet method!
john.greet === jane.greet;  // true (memory efficient)</code></pre>
      </section>

      <section class="concept-card">
        <h2>ES6 Class (Syntactic Sugar)</h2>
        <pre><code>// ES6 class syntax (same thing under the hood!)
class Person {{ '{' }}
  constructor(name) {{ '{' }}
    this.name = name;
  {{ '}' }}
  
  greet() {{ '{' }}  // Goes to Person.prototype
    return 'Hello, ' + this.name;
  {{ '}' }}
{{ '}' }}

// Inheritance
class Employee extends Person {{ '{' }}
  constructor(name, role) {{ '{' }}
    super(name);  // Call parent constructor
    this.role = role;
  {{ '}' }}
  
  introduce() {{ '{' }}
    return this.greet() + ', I am a ' + this.role;
  {{ '}' }}
{{ '}' }}</code></pre>
      </section>

      <section class="concept-card">
        <h2>Prototype Lookup Demo</h2>
        <pre><code>const animal = {{ '{' }}
  speak() {{ '{' }} return 'Some sound'; {{ '}' }}
{{ '}' }};

const dog = Object.create(animal);  // dog.__proto__ = animal
dog.bark = function() {{ '{' }} return 'Woof!'; {{ '}' }};

dog.bark();   // 'Woof!' (found on dog)
dog.speak();  // 'Some sound' (found via prototype chain)
dog.toString();  // '[object Object]' (found on Object.prototype)</code></pre>
        
        <div class="demo-box">
          <button (click)="demonstratePrototype()">Run Demo</button>
          <p class="result">{{ prototypeResult }}</p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>JavaScript uses prototypal inheritance, not classical</li>
          <li>ES6 classes are syntactic sugar over prototypes</li>
          <li>Methods on prototype are shared (memory efficient)</li>
          <li>Object.create(proto) creates object with specified prototype</li>
          <li>hasOwnProperty() checks only own properties, not inherited</li>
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
    .chain-diagram {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-top: 1rem;
    }
    .chain-item {
      background: var(--accent-blue);
      color: white;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      font-weight: 500;
    }
    .chain-item.end { background: var(--accent-red); }
    .chain-arrow {
      color: var(--accent-green);
      padding: 0.5rem;
    }
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    .comparison-table th, .comparison-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .comparison-table th { background: var(--bg-secondary); }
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
    }
    .result {
      margin-top: 0.5rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.875rem;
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
export class PrototypeDemoComponent {
  prototypeResult = '';

  demonstratePrototype(): void {
    const animal = {
      speak: () => 'Some sound'
    };
    
    const dog = Object.create(animal);
    dog.bark = () => 'Woof!';
    
    this.prototypeResult = `
dog.bark(): ${dog.bark()}
dog.speak(): ${dog.speak()}
dog.hasOwnProperty('bark'): ${dog.hasOwnProperty('bark')}
dog.hasOwnProperty('speak'): ${dog.hasOwnProperty('speak')}
'speak' in dog: ${'speak' in dog}`;
  }
}

