import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: HTTP INTERCEPTORS                                          ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS AN INTERCEPTOR?                                                     ║
 * ║  - Middleware for HTTP requests/responses                                    ║
 * ║  - Sits between HttpClient and server                                        ║
 * ║  - Implements HttpInterceptor interface                                      ║
 * ║                                                                              ║
 * ║  COMMON USE CASES:                                                           ║
 * ║  1. Add auth token to all requests                                           ║
 * ║  2. Handle errors globally                                                   ║
 * ║  3. Add loading spinner (show/hide)                                          ║
 * ║  4. Logging requests                                                         ║
 * ║  5. Caching responses                                                        ║
 * ║  6. Retry failed requests                                                    ║
 * ║                                                                              ║
 * ║  REGISTRATION:                                                               ║
 * ║  providers: [                                                                ║
 * ║    { provide: HTTP_INTERCEPTORS, useClass: MyInterceptor, multi: true }      ║
 * ║  ]                                                                           ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-interceptors-demo',
  template: `
    <div class="demo-container">
      <h1>🔌 HTTP Interceptors</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>What is an Interceptor?</h2>
        <p>Middleware that intercepts HTTP requests/responses globally.</p>
        
        <div class="flow-diagram">
          <div class="flow-item">Component</div>
          <div class="flow-arrow">→</div>
          <div class="flow-item">HttpClient</div>
          <div class="flow-arrow">→</div>
          <div class="flow-item interceptor">Interceptor</div>
          <div class="flow-arrow">→</div>
          <div class="flow-item">Server</div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Common Use Cases</h2>
        <div class="use-cases">
          <div class="use-case">
            <h4>🔐 Auth Token</h4>
            <p>Attach JWT/Bearer token to headers</p>
          </div>
          <div class="use-case">
            <h4>❌ Error Handling</h4>
            <p>Global error handling, redirect to login on 401</p>
          </div>
          <div class="use-case">
            <h4>⏳ Loading State</h4>
            <p>Show/hide loading spinner</p>
          </div>
          <div class="use-case">
            <h4>📝 Logging</h4>
            <p>Log requests and responses</p>
          </div>
        </div>
      </section>

      <section class="concept-card code-section">
        <h2>Interceptor Structure</h2>
        <pre><code>@Injectable()
export class AuthInterceptor implements HttpInterceptor {{ '{' }}
  
  intercept(req: HttpRequest&lt;any&gt;, next: HttpHandler): Observable&lt;HttpEvent&lt;any&gt;&gt; {{ '{' }}
    
    // Clone and modify request
    const authReq = req.clone({{ '{' }}
      setHeaders: {{ '{' }}
        Authorization: 'Bearer ' + this.getToken()
      {{ '}' }}
    {{ '}' }});
    
    // Pass to next handler
    return next.handle(authReq).pipe(
      catchError(error => {{ '{' }}
        if (error.status === 401) {{ '{' }}
          // Handle unauthorized
        {{ '}' }}
        return throwError(() => error);
      {{ '}' }})
    );
  {{ '}' }}
{{ '}' }}</code></pre>
      </section>

      <section class="concept-card">
        <h2>Test the Interceptor</h2>
        <div class="example-box">
          <button (click)="makeRequest()">Make HTTP Request</button>
          <p>Check console to see interceptor logs</p>
          <p *ngIf="response">Response: {{ response | json }}</p>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Interceptors run in order they're provided (multi: true)</li>
          <li>Request is immutable - use clone() to modify</li>
          <li>Must call next.handle() to pass request to next interceptor</li>
          <li>Can modify both request (before) and response (after)</li>
          <li>Use finalize() operator for cleanup (like hiding spinner)</li>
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
    .flow-diagram {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin: 1.5rem 0;
      flex-wrap: wrap;
    }
    .flow-item {
      background: var(--bg-secondary);
      padding: 0.75rem 1rem;
      border-radius: 6px;
      border: 1px solid var(--border-color);
    }
    .flow-item.interceptor {
      background: var(--accent-purple);
      color: white;
      border-color: var(--accent-purple);
    }
    .flow-arrow { color: var(--accent-green); }
    .use-cases {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .use-case {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
    }
    .use-case h4 { margin-bottom: 0.5rem; }
    .use-case p { font-size: 0.875rem; color: var(--text-secondary); }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
    }
    code { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
    }
    button {
      background: var(--accent-blue);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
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
export class InterceptorsDemoComponent {
  response: any = null;

  constructor(private http: HttpClient) {}

  makeRequest(): void {
    // TODO: Make HTTP request - interceptor will log it
    this.http.get('https://jsonplaceholder.typicode.com/todos/1')
      .subscribe({
        next: (data) => this.response = data,
        error: (err) => console.error('Error:', err)
      });
  }
}

