import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: ROUTING & ROUTE GUARDS                                     ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  ANGULAR ROUTING:                                                            ║
 * ║  - RouterModule.forRoot(routes) - Main app routes                            ║
 * ║  - RouterModule.forChild(routes) - Feature module routes                     ║
 * ║  - <router-outlet> - Where routed component renders                          ║
 * ║  - routerLink, routerLinkActive - Navigation directives                      ║
 * ║                                                                              ║
 * ║  ROUTE GUARDS:                                                               ║
 * ║  1. CanActivate - Can user access this route?                                ║
 * ║  2. CanDeactivate - Can user leave this route?                               ║
 * ║  3. CanLoad - Should lazy module be loaded?                                  ║
 * ║  4. Resolve - Pre-fetch data before route activates                          ║
 * ║  5. CanActivateChild - Guard child routes                                    ║
 * ║                                                                              ║
 * ║  FUNCTIONAL GUARDS (Angular 14+):                                            ║
 * ║  - Can be simple functions instead of classes                                ║
 * ║  - inject() to get dependencies                                              ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-routing-guards-demo',
  template: `
    <div class="demo-container">
      <h1>🛡️ Routing & Route Guards</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>Route Configuration</h2>
        <pre><code>const routes: Routes = [
  {{ '{' }} path: '', redirectTo: '/home', pathMatch: 'full' {{ '}' }},
  {{ '{' }} path: 'home', component: HomeComponent {{ '}' }},
  {{ '{' }} 
    path: 'admin', 
    component: AdminComponent,
    canActivate: [AuthGuard]  // Guard this route
  {{ '}' }},
  {{ '{' }}
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module')
      .then(m => m.DashboardModule),
    canLoad: [AuthGuard]  // Guard lazy loading
  {{ '}' }},
  {{ '{' }} path: '**', component: NotFoundComponent {{ '}' }}  // Wildcard
];</code></pre>
      </section>

      <section class="concept-card">
        <h2>Route Guards</h2>
        <div class="guards-grid">
          <div class="guard-item">
            <h4>🔐 CanActivate</h4>
            <p>Checks if user can access route</p>
            <code>Used for: Auth check, role check</code>
          </div>
          <div class="guard-item">
            <h4>🚪 CanDeactivate</h4>
            <p>Confirms leaving route (unsaved changes?)</p>
            <code>Used for: Form protection</code>
          </div>
          <div class="guard-item">
            <h4>📦 CanLoad</h4>
            <p>Controls lazy module loading</p>
            <code>Used for: Prevent loading admin module</code>
          </div>
          <div class="guard-item">
            <h4>📊 Resolve</h4>
            <p>Pre-fetches data before activation</p>
            <code>Used for: Load user data before profile</code>
          </div>
        </div>
      </section>

      <section class="concept-card code-section">
        <h2>Guard Implementation (Class-based)</h2>
        <pre><code>@Injectable({{ '{' }} providedIn: 'root' {{ '}' }})
export class AuthGuard implements CanActivate {{ '{' }}
  constructor(
    private authService: AuthService,
    private router: Router
  ) {{ '{' }}{{ '}' }}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {{ '{' }}
    
    if (this.authService.isLoggedIn()) {{ '{' }}
      return true;
    {{ '}' }}
    
    // Redirect to login with return URL
    return this.router.createUrlTree(['/login'], {{ '{' }}
      queryParams: {{ '{' }} returnUrl: state.url {{ '}' }}
    {{ '}' }});
  {{ '}' }}
{{ '}' }}</code></pre>
      </section>

      <section class="concept-card code-section">
        <h2>Functional Guard (Angular 14+)</h2>
        <pre><code>// Simpler syntax using inject()
export const authGuard: CanActivateFn = (route, state) => {{ '{' }}
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.isLoggedIn()) {{ '{' }}
    return true;
  {{ '}' }}
  
  return router.createUrlTree(['/login']);
{{ '}' }};</code></pre>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Guards can return boolean, Observable&lt;boolean&gt;, Promise&lt;boolean&gt;, or UrlTree</li>
          <li>UrlTree allows redirect instead of just blocking</li>
          <li>Multiple guards run in order - all must pass</li>
          <li>CanLoad prevents even loading the module bundle</li>
          <li>Functional guards are simpler and recommended in Angular 14+</li>
          <li>Use ActivatedRoute to access route params, query params, data</li>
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
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
    }
    code { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; }
    .guards-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .guard-item {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      border-left: 3px solid var(--accent-purple);
    }
    .guard-item h4 { margin-bottom: 0.5rem; }
    .guard-item p { font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem; }
    .guard-item code {
      display: block;
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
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
export class RoutingGuardsDemoComponent {}

