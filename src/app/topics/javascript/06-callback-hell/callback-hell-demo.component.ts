import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: CALLBACK HELL / PYRAMID OF DOOM                            ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS CALLBACK HELL?                                                      ║
 * ║  - Deeply nested callbacks making code hard to read/maintain                 ║
 * ║  - Also called "Pyramid of Doom" due to visual shape                         ║
 * ║  - Common in async operations (file reading, API calls)                      ║
 * ║                                                                              ║
 * ║  PROBLEMS:                                                                   ║
 * ║  1. Hard to read and understand                                              ║
 * ║  2. Difficult to debug                                                       ║
 * ║  3. Error handling is messy                                                  ║
 * ║  4. Code duplication                                                         ║
 * ║                                                                              ║
 * ║  SOLUTIONS:                                                                  ║
 * ║  1. Named functions (extract callbacks)                                      ║
 * ║  2. Promises with .then() chains                                             ║
 * ║  3. Async/Await (cleanest solution)                                          ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-callback-hell-demo',
  template: `
    <div class="demo-container">
      <h1>🔥 Callback Hell / Pyramid of Doom</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card problem">
        <h2>❌ The Problem: Callback Hell</h2>
        <pre><code>getUser(userId, function(user) {{ '{' }}
  getOrders(user.id, function(orders) {{ '{' }}
    getOrderDetails(orders[0].id, function(details) {{ '{' }}
      getShippingInfo(details.shippingId, function(shipping) {{ '{' }}
        getDeliveryDate(shipping.trackingId, function(date) {{ '{' }}
          // 🤯 5 levels deep! Hard to read!
          console.log('Delivery date:', date);
        {{ '}' }});
      {{ '}' }});
    {{ '}' }});
  {{ '}' }});
{{ '}' }});</code></pre>
        <p class="warning">⚠️ Each nested callback adds complexity and makes error handling difficult!</p>
      </section>

      <section class="concept-card solution">
        <h2>✅ Solution 1: Named Functions</h2>
        <pre><code>function handleDeliveryDate(date) {{ '{' }}
  console.log('Delivery date:', date);
{{ '}' }}

function handleShipping(shipping) {{ '{' }}
  getDeliveryDate(shipping.trackingId, handleDeliveryDate);
{{ '}' }}

function handleDetails(details) {{ '{' }}
  getShippingInfo(details.shippingId, handleShipping);
{{ '}' }}

function handleOrders(orders) {{ '{' }}
  getOrderDetails(orders[0].id, handleDetails);
{{ '}' }}

function handleUser(user) {{ '{' }}
  getOrders(user.id, handleOrders);
{{ '}' }}

getUser(userId, handleUser);  // Flat structure!</code></pre>
      </section>

      <section class="concept-card solution">
        <h2>✅ Solution 2: Promises</h2>
        <pre><code>getUser(userId)
  .then(user => getOrders(user.id))
  .then(orders => getOrderDetails(orders[0].id))
  .then(details => getShippingInfo(details.shippingId))
  .then(shipping => getDeliveryDate(shipping.trackingId))
  .then(date => console.log('Delivery date:', date))
  .catch(error => console.error('Error:', error));

// Flat chain, single error handler! 🎉</code></pre>
      </section>

      <section class="concept-card solution best">
        <h2>✅ Solution 3: Async/Await (Best!)</h2>
        <pre><code>async function getDeliveryInfo(userId) {{ '{' }}
  try {{ '{' }}
    const user = await getUser(userId);
    const orders = await getOrders(user.id);
    const details = await getOrderDetails(orders[0].id);
    const shipping = await getShippingInfo(details.shippingId);
    const date = await getDeliveryDate(shipping.trackingId);
    
    console.log('Delivery date:', date);
    return date;
  {{ '}' }} catch (error) {{ '{' }}
    console.error('Error:', error);
  {{ '}' }}
{{ '}' }}

// Looks synchronous, easy to read! 🎉</code></pre>
      </section>

      <section class="concept-card">
        <h2>Live Comparison</h2>
        <div class="demo-buttons">
          <button (click)="demoCallbackHell()">Run Callback Hell</button>
          <button (click)="demoAsyncAwait()">Run Async/Await</button>
        </div>
        <p class="result">{{ demoResult }}</p>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Callback Hell is a code smell, not an error</li>
          <li>Promises flatten the structure with .then() chains</li>
          <li>Async/Await makes async code look synchronous</li>
          <li>Error handling: try/catch with async/await, .catch() with Promises</li>
          <li>Modern JS prefers async/await for readability</li>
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
    .concept-card.problem { border-color: var(--accent-red); }
    .concept-card.solution { border-color: var(--accent-green); }
    .concept-card.best { 
      border-color: var(--accent-green);
      background: linear-gradient(135deg, var(--bg-card), rgba(63, 185, 80, 0.1));
    }
    .concept-card h2 { color: var(--accent-orange); margin-bottom: 0.5rem; }
    .problem h2 { color: var(--accent-red); }
    .solution h2 { color: var(--accent-green); }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin-top: 0.5rem;
    }
    code { font-size: 0.75rem; }
    .warning {
      color: var(--accent-orange);
      font-size: 0.875rem;
      margin-top: 0.5rem;
    }
    .demo-buttons {
      margin-bottom: 1rem;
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
    .result {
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
export class CallbackHellDemoComponent {
  demoResult = '';

  demoCallbackHell(): void {
    this.demoResult = 'Running callback hell...';
    
    // Simulating nested callbacks
    setTimeout(() => {
      this.demoResult = 'Step 1: Got user';
      setTimeout(() => {
        this.demoResult += '\nStep 2: Got orders';
        setTimeout(() => {
          this.demoResult += '\nStep 3: Got details';
          setTimeout(() => {
            this.demoResult += '\nStep 4: Complete! (Nested 4 levels)';
          }, 200);
        }, 200);
      }, 200);
    }, 200);
  }

  async demoAsyncAwait(): Promise<void> {
    this.demoResult = 'Running async/await...';
    
    const delay = (ms: number) => new Promise(r => setTimeout(r, ms));
    
    await delay(200);
    this.demoResult = 'Step 1: Got user';
    
    await delay(200);
    this.demoResult += '\nStep 2: Got orders';
    
    await delay(200);
    this.demoResult += '\nStep 3: Got details';
    
    await delay(200);
    this.demoResult += '\nStep 4: Complete! (Flat & clean!)';
  }
}

