import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: ANGULAR SERVICE                                            ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WHAT IS A SERVICE?                                                          ║
 * ║  - Class with @Injectable() decorator                                        ║
 * ║  - Reusable business logic separate from components                          ║
 * ║  - Injected via Dependency Injection (DI)                                    ║
 * ║                                                                              ║
 * ║  DEPENDENCY INJECTION (DI):                                                  ║
 * ║  - Design pattern where dependencies are provided externally                 ║
 * ║  - Angular's injector creates and manages service instances                  ║
 * ║  - Services injected via constructor                                         ║
 * ║                                                                              ║
 * ║  PROVIDER SCOPES:                                                            ║
 * ║  1. providedIn: 'root' - App-wide singleton (tree-shakable)                  ║
 * ║  2. providedIn: 'any' - New instance per lazy-loaded module                  ║
 * ║  3. Module providers array - Scoped to module                                ║
 * ║  4. Component providers array - New instance per component                   ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-service-demo',
  template: `
    <div class="demo-container">
      <h1>🔧 Service & Dependency Injection</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>What is a Service?</h2>
        <p>A class decorated with @Injectable() that contains reusable logic, 
           API calls, and shared data separate from components.</p>
        
        <div class="example-box">
          <h4>User Service Demo:</h4>
          <p>Users loaded: <strong>{{ users.length }}</strong></p>
          <ul>
            <li *ngFor="let user of users">{{ user.name }} ({{ user.email }})</li>
          </ul>
          <button (click)="loadUsers()">Reload Users</button>
        </div>
      </section>

      <section class="concept-card">
        <h2>Provider Scopes</h2>
        <div class="scope-grid">
          <div class="scope-item root">
            <h4>providedIn: 'root'</h4>
            <p>App-wide singleton, tree-shakable</p>
            <code>@Injectable({{ '{' }} providedIn: 'root' {{ '}' }})</code>
          </div>
          <div class="scope-item module">
            <h4>Module providers</h4>
            <p>Scoped to specific module</p>
            <code>providers: [MyService]</code>
          </div>
          <div class="scope-item component">
            <h4>Component providers</h4>
            <p>New instance per component</p>
            <code>@Component({{ '{' }} providers: [MyService] {{ '}' }})</code>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>Dependency Injection Tokens</h2>
        <ul>
          <li><code>useClass</code> - Provide different implementation</li>
          <li><code>useValue</code> - Provide static value</li>
          <li><code>useFactory</code> - Use factory function</li>
          <li><code>useExisting</code> - Alias to existing provider</li>
        </ul>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Services are singletons by default with providedIn: 'root'</li>
          <li>Use services for API calls, state management, utility functions</li>
          <li>Components should be "thin" - delegate logic to services</li>
          <li>Hierarchical injector: Child can override parent's provider</li>
          <li>InjectionToken for non-class dependencies (config, primitives)</li>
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
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    button {
      background: var(--accent-blue);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      margin-top: 0.5rem;
    }
    .scope-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .scope-item {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      border-left: 3px solid;
    }
    .scope-item.root { border-color: var(--accent-green); }
    .scope-item.module { border-color: var(--accent-blue); }
    .scope-item.component { border-color: var(--accent-purple); }
    .scope-item h4 { margin-bottom: 0.5rem; }
    .scope-item p { font-size: 0.875rem; color: var(--text-secondary); }
    code {
      display: block;
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      margin-top: 0.5rem;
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
export class ServiceDemoComponent implements OnInit {
  users: Array<{ name: string; email: string }> = [];

  // Service injected via constructor (Dependency Injection)
  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    // TODO: Call service method to get users
    this.users = this.userService.getUsers();
  }
}

