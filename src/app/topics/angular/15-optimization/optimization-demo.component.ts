import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: OPTIMIZING ANGULAR APPLICATIONS                            ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  KEY OPTIMIZATION TECHNIQUES:                                                ║
 * ║                                                                              ║
 * ║  1. OnPush Change Detection                                                  ║
 * ║     - Only check when @Input changes or event occurs                         ║
 * ║     - Major performance improvement                                          ║
 * ║                                                                              ║
 * ║  2. TrackBy in *ngFor                                                        ║
 * ║     - Helps Angular identify items, avoid re-rendering whole list            ║
 * ║                                                                              ║
 * ║  3. Lazy Loading                                                             ║
 * ║     - Load feature modules on demand                                         ║
 * ║     - Reduces initial bundle size                                            ║
 * ║                                                                              ║
 * ║  4. Pure Pipes                                                               ║
 * ║     - Only recalculate when input reference changes                          ║
 * ║                                                                              ║
 * ║  5. AOT Compilation (default in production)                                  ║
 * ║     - Compile at build time, not runtime                                     ║
 * ║                                                                              ║
 * ║  6. Tree Shaking                                                             ║
 * ║     - Remove unused code from bundle                                         ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-optimization-demo',
  changeDetection: ChangeDetectionStrategy.OnPush, // Optimization!
  template: `
    <div class="demo-container">
      <h1>⚡ Optimizing Angular Apps</h1>
      <span class="tag angular">Performance</span>
      
      <section class="concept-card">
        <h2>1. OnPush Change Detection</h2>
        <div class="importance">🔥 Most Important Optimization</div>
        
        <div class="example-box">
          <p>Default: Checks entire component tree on any event</p>
          <p>OnPush: Only checks when:</p>
          <ul>
            <li>@Input reference changes (not mutations!)</li>
            <li>Event from component or child</li>
            <li>Async pipe receives new value</li>
            <li>Manual markForCheck()</li>
          </ul>
          
          <div class="code-snippet">
            <code>@Component({{ '{' }}</code>
            <code>  changeDetection: ChangeDetectionStrategy.OnPush</code>
            <code>{{ '}' }})</code>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>2. TrackBy in *ngFor</h2>
        
        <div class="example-box">
          <p>Without trackBy: Angular re-renders entire list on change</p>
          <p>With trackBy: Angular only updates changed items</p>
          
          <div class="demo-list">
            <div *ngFor="let item of items; trackBy: trackByFn" class="list-item">
              {{ item.name }}
            </div>
          </div>
          <button (click)="addItem()">Add Item</button>
          
          <div class="code-snippet">
            <code>*ngFor="let item of items; trackBy: trackByFn"</code>
            <code></code>
            <code>trackByFn(index: number, item: Item): number {{ '{' }}</code>
            <code>  return item.id; // Unique identifier</code>
            <code>{{ '}' }}</code>
          </div>
        </div>
      </section>

      <section class="concept-card">
        <h2>3. Lazy Loading Modules</h2>
        
        <div class="example-box">
          <p>Load feature modules only when needed</p>
          
          <div class="code-snippet">
            <code>{{ '{' }} path: 'admin',</code>
            <code>  loadChildren: () =></code>
            <code>    import('./admin/admin.module')</code>
            <code>      .then(m => m.AdminModule)</code>
            <code>{{ '}' }}</code>
          </div>
          
          <p class="benefit">✅ Reduces initial bundle size</p>
          <p class="benefit">✅ Faster initial load time</p>
        </div>
      </section>

      <section class="concept-card">
        <h2>4. Other Optimization Techniques</h2>
        
        <div class="techniques-grid">
          <div class="technique">
            <h4>Pure Pipes</h4>
            <p>Only run when input reference changes</p>
          </div>
          <div class="technique">
            <h4>AOT Compilation</h4>
            <p>Compile templates at build time</p>
          </div>
          <div class="technique">
            <h4>Tree Shaking</h4>
            <p>Remove unused code from bundle</p>
          </div>
          <div class="technique">
            <h4>Virtual Scrolling</h4>
            <p>Render only visible items in long lists</p>
          </div>
          <div class="technique">
            <h4>Web Workers</h4>
            <p>Offload heavy computation</p>
          </div>
          <div class="technique">
            <h4>Preloading Strategy</h4>
            <p>Preload lazy modules in background</p>
          </div>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>OnPush requires immutable data patterns</li>
          <li>Use async pipe with OnPush - handles change detection automatically</li>
          <li>trackBy should return unique, stable identifier</li>
          <li>Bundle analysis: ng build --stats-json + webpack-bundle-analyzer</li>
          <li>Use source-map-explorer to analyze bundle</li>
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
    .importance {
      background: var(--accent-red);
      color: white;
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.875rem;
      margin-bottom: 1rem;
    }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .code-snippet {
      background: var(--bg-primary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .code-snippet code {
      display: block;
      font-size: 0.8rem;
      margin: 0.25rem 0;
    }
    .benefit {
      color: var(--accent-green);
      font-size: 0.875rem;
      margin: 0.25rem 0;
    }
    .demo-list {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin: 1rem 0;
    }
    .list-item {
      background: var(--accent-purple);
      color: white;
      padding: 0.5rem 1rem;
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
    .techniques-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-top: 1rem;
    }
    .technique {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
    }
    .technique h4 { color: var(--accent-green); margin-bottom: 0.5rem; }
    .technique p { font-size: 0.8rem; color: var(--text-secondary); }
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
export class OptimizationDemoComponent {
  items = [
    { id: 1, name: 'Angular' },
    { id: 2, name: 'React' },
    { id: 3, name: 'Vue' }
  ];

  // trackBy function for *ngFor optimization
  trackByFn(index: number, item: { id: number; name: string }): number {
    return item.id; // Return unique identifier
  }

  addItem(): void {
    const id = this.items.length + 1;
    // Must create new array for OnPush!
    this.items = [...this.items, { id, name: `Item ${id}` }];
  }
}

