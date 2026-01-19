import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: JAVASCRIPT PROMISE                                         ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS A PROMISE?                                                          ║
 * ║  - Object representing eventual completion/failure of async operation        ║
 * ║  - Three states: Pending, Fulfilled, Rejected                                ║
 * ║  - Once settled (fulfilled/rejected), state cannot change                    ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-promise-demo',
  template: `
    <div class="demo-container">
      <h1>🤝 JavaScript Promise</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>Promise States</h2>
        <div class="states">
          <div class="state pending">
            <h4>⏳ Pending</h4>
            <p>Initial state, not yet settled</p>
          </div>
          <div class="state fulfilled">
            <h4>✅ Fulfilled</h4>
            <p>Operation completed successfully</p>
          </div>
          <div class="state rejected">
            <h4>❌ Rejected</h4>
            <p>Operation failed</p>
          </div>
        </div>
      </section>

      <!-- Interactive Playground: Basic Promise -->
      <section class="concept-card">
        <h2>🧪 Try It: Creating Promises</h2>
        <app-code-playground
          title="Basic Promise"
          [initialCode]="basicPromiseCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Promise Chaining -->
      <section class="concept-card">
        <h2>🧪 Try It: Promise Chaining</h2>
        <app-code-playground
          title="Promise Chain"
          [initialCode]="chainCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Promise.all, race, allSettled -->
      <section class="concept-card">
        <h2>🧪 Try It: Promise.all vs race vs allSettled</h2>
        <app-code-playground
          title="Promise Static Methods"
          [initialCode]="staticMethodsCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Async/Await -->
      <section class="concept-card">
        <h2>🧪 Try It: Async/Await</h2>
        <p class="note">Async/await is syntactic sugar over Promises - much cleaner!</p>
        <app-code-playground
          title="Async/Await"
          [initialCode]="asyncAwaitCode">
        </app-code-playground>
      </section>

      <!-- Interactive Playground: Error Handling -->
      <section class="concept-card">
        <h2>🧪 Try It: Error Handling</h2>
        <app-code-playground
          title="Error Handling"
          [initialCode]="errorHandlingCode">
        </app-code-playground>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Promise is always async - .then() callback runs in microtask queue</li>
          <li>Promise chain: return value from .then() becomes next .then()'s input</li>
          <li>async function always returns a Promise</li>
          <li>await can only be used inside async function</li>
          <li>Promise.all is faster than sequential awaits for parallel operations</li>
          <li>Promise.allSettled never rejects - gets all results</li>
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
    .states {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .state {
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }
    .state h4 { margin-bottom: 0.5rem; }
    .state p { font-size: 0.85rem; color: var(--text-secondary); }
    .state.pending { 
      background: rgba(245, 158, 11, 0.15); 
      border: 1px solid var(--accent-orange); 
    }
    .state.fulfilled { 
      background: rgba(34, 197, 94, 0.15); 
      border: 1px solid var(--accent-green); 
    }
    .state.rejected { 
      background: rgba(239, 68, 68, 0.15); 
      border: 1px solid var(--accent-red); 
    }
    .note {
      background: rgba(59, 130, 246, 0.15);
      border-left: 3px solid var(--accent-blue);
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
  `]
})
export class PromiseDemoComponent {

  basicPromiseCode = `// Creating a Promise
const myPromise = new Promise((resolve, reject) => {
  // Simulating async operation
  const success = true;
  
  setTimeout(() => {
    if (success) {
      resolve('Operation successful! 🎉');
    } else {
      reject('Operation failed! 😢');
    }
  }, 500);
});

// Using the Promise
myPromise
  .then(result => {
    console.log('Success:', result);
    return 'Next value';  // Returned value goes to next .then()
  })
  .then(next => {
    console.log('Chained:', next);
  })
  .catch(error => {
    console.log('Error:', error);
  })
  .finally(() => {
    console.log('Finally: Always runs!');
  });`;

  chainCode = `// Promise Chaining
function step1() {
  return new Promise(resolve => {
    setTimeout(() => resolve('Step 1 done'), 200);
  });
}

function step2(prev) {
  return new Promise(resolve => {
    setTimeout(() => resolve(prev + ' → Step 2 done'), 200);
  });
}

function step3(prev) {
  return new Promise(resolve => {
    setTimeout(() => resolve(prev + ' → Step 3 done'), 200);
  });
}

// Chain them together
step1()
  .then(result => {
    console.log(result);
    return step2(result);
  })
  .then(result => {
    console.log(result);
    return step3(result);
  })
  .then(result => {
    console.log('Final:', result);
  });`;

  staticMethodsCode = `// Promise.all - Wait for ALL to complete
const p1 = Promise.resolve('A');
const p2 = new Promise(r => setTimeout(() => r('B'), 100));
const p3 = Promise.resolve('C');

Promise.all([p1, p2, p3])
  .then(results => console.log('Promise.all:', results));

// Promise.race - First to settle wins
const fast = new Promise(r => setTimeout(() => r('Fast!'), 50));
const slow = new Promise(r => setTimeout(() => r('Slow...'), 200));

Promise.race([fast, slow])
  .then(winner => console.log('Promise.race winner:', winner));

// Promise.allSettled - Get ALL results (never rejects)
const success = Promise.resolve('Success!');
const failure = Promise.reject('Failed!');

Promise.allSettled([success, failure])
  .then(results => {
    console.log('Promise.allSettled:');
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') {
        console.log(\`  [\${i}] ✅ \${r.value}\`);
      } else {
        console.log(\`  [\${i}] ❌ \${r.reason}\`);
      }
    });
  });`;

  asyncAwaitCode = `// Async/Await - Cleaner syntax!

// Simulate API call
function fetchUser(id) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id, name: 'John Doe' }), 200);
  });
}

function fetchPosts(userId) {
  return new Promise(resolve => {
    setTimeout(() => resolve(['Post 1', 'Post 2', 'Post 3']), 200);
  });
}

// Using async/await (looks synchronous!)
async function getUserData() {
  console.log('Fetching user...');
  const user = await fetchUser(1);
  console.log('User:', user);
  
  console.log('Fetching posts...');
  const posts = await fetchPosts(user.id);
  console.log('Posts:', posts);
  
  return { user, posts };
}

// Parallel with async/await
async function getParallel() {
  console.log('\\nParallel fetch...');
  const [user, posts] = await Promise.all([
    fetchUser(1),
    fetchPosts(1)
  ]);
  console.log('Both done:', { user: user.name, postCount: posts.length });
}

// Run both
getUserData().then(() => getParallel());`;

  errorHandlingCode = `// Error Handling with Promises

// Using .catch()
Promise.reject('Something went wrong!')
  .catch(error => {
    console.log('Caught with .catch():', error);
    return 'Recovered!';  // Can recover from error
  })
  .then(result => {
    console.log('After recovery:', result);
  });

// Using try/catch with async/await
async function riskyOperation() {
  try {
    // Simulating error
    const result = await Promise.reject('API Error!');
    console.log('This never runs');
  } catch (error) {
    console.log('\\nCaught with try/catch:', error);
    // Handle error gracefully
    return 'Fallback value';
  } finally {
    console.log('Cleanup in finally');
  }
}

riskyOperation().then(r => console.log('Result:', r));

// Error propagation
Promise.resolve('start')
  .then(v => { throw new Error('Oops!'); })
  .then(v => console.log('Skipped!'))  // This is skipped
  .then(v => console.log('Also skipped!'))  // This too
  .catch(e => console.log('\\nError propagated:', e.message));`;
}
