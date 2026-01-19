import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: map, filter, reduce                                        ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  map(): Transform each element, returns new array of same length             ║
 * ║  filter(): Keep elements that pass test, returns new filtered array          ║
 * ║  reduce(): Reduce array to single value (sum, object, etc.)                  ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-map-filter-reduce-demo',
  template: `
    <div class="demo-container">
      <h1>🗺️ map, filter, reduce</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>Overview</h2>
        <div class="method-grid">
          <div class="method-card map">
            <h4>map()</h4>
            <p>Transform each element</p>
            <code>[1,2,3].map(x => x*2) → [2,4,6]</code>
          </div>
          <div class="method-card filter">
            <h4>filter()</h4>
            <p>Keep matching elements</p>
            <code>[1,2,3,4].filter(x => x>2) → [3,4]</code>
          </div>
          <div class="method-card reduce">
            <h4>reduce()</h4>
            <p>Reduce to single value</p>
            <code>[1,2,3].reduce((a,b) => a+b, 0) → 6</code>
          </div>
        </div>
      </section>

      <!-- Interactive Playground: map -->
      <section class="concept-card">
        <h2>🧪 Try It: map()</h2>
        <p>Transform each element in an array. Returns a new array of the same length.</p>
        <app-code-playground
          title="Array map()"
          [initialCode]="mapCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: filter -->
      <section class="concept-card">
        <h2>🧪 Try It: filter()</h2>
        <p>Keep only elements that pass a test. Returns a new (potentially shorter) array.</p>
        <app-code-playground
          title="Array filter()"
          [initialCode]="filterCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: reduce -->
      <section class="concept-card">
        <h2>🧪 Try It: reduce()</h2>
        <p>Reduce array to a single value. Can return number, string, object, or even array!</p>
        <app-code-playground
          title="Array reduce()"
          [initialCode]="reduceCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Chaining -->
      <section class="concept-card">
        <h2>🔥 Chaining - Real World Example</h2>
        <p>Chain methods together for powerful data transformations!</p>
        <app-code-playground
          title="Method Chaining"
          [initialCode]="chainCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Implement with reduce -->
      <section class="concept-card">
        <h2>🎓 Advanced: Implement map & filter with reduce</h2>
        <p class="advanced-note">Classic interview question: Can you implement map and filter using reduce?</p>
        <app-code-playground
          title="Implement with reduce"
          [initialCode]="implementCode">
        </app-code-playground>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li><strong>map:</strong> Same length output, transforms each element</li>
          <li><strong>filter:</strong> Potentially shorter output, keeps matching elements</li>
          <li><strong>reduce:</strong> Single value output (number, object, array, etc.)</li>
          <li>All return NEW arrays - original unchanged (immutable)</li>
          <li>reduce's second argument is initial value - always provide it!</li>
          <li>forEach returns undefined - can't chain it!</li>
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
    .method-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .method-card {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }
    .method-card.map { border-top: 3px solid var(--accent-blue); }
    .method-card.filter { border-top: 3px solid var(--accent-green); }
    .method-card.reduce { border-top: 3px solid var(--accent-purple); }
    .method-card h4 { 
      font-family: var(--font-code);
      margin-bottom: 0.5rem;
    }
    .method-card p { 
      font-size: 0.85rem; 
      color: var(--text-secondary);
      margin-bottom: 0.5rem;
    }
    .method-card code {
      display: block;
      font-size: 0.7rem;
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
    }
    .advanced-note {
      background: rgba(139, 92, 246, 0.15);
      border-left: 3px solid var(--accent-purple);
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
export class MapFilterReduceDemoComponent {

  mapCode = `// map() - Transform each element
const numbers = [1, 2, 3, 4, 5];

// Double each number
const doubled = numbers.map(n => n * 2);
console.log('Doubled:', doubled);

// Square each number
const squared = numbers.map(n => n * n);
console.log('Squared:', squared);

// Extract property from objects
const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Charlie', age: 35 }
];
const names = users.map(user => user.name);
console.log('Names:', names);

// With index
const withIndex = numbers.map((n, i) => \`Item \${i}: \${n}\`);
console.log('With index:', withIndex);`;

  filterCode = `// filter() - Keep elements that pass a test
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Keep only even numbers
const evens = numbers.filter(n => n % 2 === 0);
console.log('Evens:', evens);

// Keep numbers greater than 5
const greaterThan5 = numbers.filter(n => n > 5);
console.log('Greater than 5:', greaterThan5);

// Filter objects
const products = [
  { name: 'Laptop', price: 1000, inStock: true },
  { name: 'Phone', price: 500, inStock: true },
  { name: 'Tablet', price: 300, inStock: false },
  { name: 'Watch', price: 200, inStock: true }
];

const inStock = products.filter(p => p.inStock);
console.log('In stock:', inStock.map(p => p.name));

const affordable = products.filter(p => p.price < 400);
console.log('Under $400:', affordable.map(p => p.name));`;

  reduceCode = `// reduce() - Reduce to a single value
const numbers = [1, 2, 3, 4, 5];

// Sum all numbers
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log('Sum:', sum);

// Find max value
const max = numbers.reduce((a, b) => a > b ? a : b);
console.log('Max:', max);

// Count occurrences (reduce to object)
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log('Fruit count:', count);

// Flatten array
const nested = [[1, 2], [3, 4], [5, 6]];
const flat = nested.reduce((acc, arr) => [...acc, ...arr], []);
console.log('Flattened:', flat);

// Group by property
const people = [
  { name: 'Alice', dept: 'Engineering' },
  { name: 'Bob', dept: 'Sales' },
  { name: 'Charlie', dept: 'Engineering' }
];
const byDept = people.reduce((acc, person) => {
  const dept = person.dept;
  acc[dept] = acc[dept] || [];
  acc[dept].push(person.name);
  return acc;
}, {});
console.log('By department:', byDept);`;

  chainCode = `// Method Chaining - Powerful combinations!
const products = [
  { name: 'Laptop', price: 1200, category: 'Electronics', inStock: true },
  { name: 'Shirt', price: 50, category: 'Clothing', inStock: true },
  { name: 'Phone', price: 800, category: 'Electronics', inStock: false },
  { name: 'Jeans', price: 80, category: 'Clothing', inStock: true },
  { name: 'Tablet', price: 400, category: 'Electronics', inStock: true },
  { name: 'Headphones', price: 150, category: 'Electronics', inStock: true }
];

// Get total price of in-stock electronics over $100
const total = products
  .filter(p => p.inStock)           // Keep in-stock only
  .filter(p => p.category === 'Electronics')  // Electronics only
  .filter(p => p.price > 100)       // Price > $100
  .map(p => p.price)                // Extract prices
  .reduce((sum, price) => sum + price, 0);  // Sum up

console.log('Total:', '$' + total);

// Get names of affordable in-stock items
const affordable = products
  .filter(p => p.inStock && p.price < 200)
  .map(p => p.name)
  .join(', ');

console.log('Affordable items:', affordable);

// Category summary
const summary = products
  .filter(p => p.inStock)
  .reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + p.price;
    return acc;
  }, {});

console.log('Category totals:', summary);`;

  implementCode = `// Implement map() using reduce()
function myMap(arr, fn) {
  return arr.reduce((acc, item, index) => {
    acc.push(fn(item, index, arr));
    return acc;
  }, []);
}

// Test myMap
const numbers = [1, 2, 3, 4, 5];
const doubled = myMap(numbers, x => x * 2);
console.log('myMap result:', doubled);

// Implement filter() using reduce()
function myFilter(arr, predicate) {
  return arr.reduce((acc, item, index) => {
    if (predicate(item, index, arr)) {
      acc.push(item);
    }
    return acc;
  }, []);
}

// Test myFilter
const evens = myFilter(numbers, x => x % 2 === 0);
console.log('myFilter result:', evens);

// Bonus: Implement find() using reduce()
function myFind(arr, predicate) {
  return arr.reduce((found, item) => {
    if (found !== undefined) return found;
    return predicate(item) ? item : undefined;
  }, undefined);
}

const firstEven = myFind(numbers, x => x % 2 === 0);
console.log('myFind result:', firstEven);`;
}
