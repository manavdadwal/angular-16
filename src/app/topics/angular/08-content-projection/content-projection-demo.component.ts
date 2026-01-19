import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: ng-content, ng-template, ng-container                      ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  ng-content (Content Projection):                                            ║
 * ║  - Project content from parent into child component                          ║
 * ║  - Like "slots" in other frameworks                                          ║
 * ║  - Can use select attribute for multi-slot projection                        ║
 * ║                                                                              ║
 * ║  ng-template:                                                                ║
 * ║  - Defines a template that's NOT rendered by default                         ║
 * ║  - Used with structural directives (*ngIf, *ngFor)                           ║
 * ║  - Can be rendered programmatically with ngTemplateOutlet                    ║
 * ║                                                                              ║
 * ║  ng-container:                                                               ║
 * ║  - Grouping element that doesn't add extra DOM element                       ║
 * ║  - Perfect for multiple structural directives                                ║
 * ║  - Useful with ngTemplateOutlet                                              ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-content-projection-demo',
  template: `
    <div class="demo-container">
      <h1>📦 ng-content, ng-template, ng-container</h1>
      <span class="tag angular">Angular Core</span>
      
      <!-- ng-content Demo -->
      <section class="concept-card">
        <h2>1. ng-content (Content Projection)</h2>
        <p>Project content from parent into child component slots</p>
        
        <div class="example-box">
          <app-card-wrapper>
            <h3 slot="header">This is projected header</h3>
            <p>This is projected body content!</p>
            <button slot="footer">Projected Button</button>
          </app-card-wrapper>
        </div>
      </section>

      <!-- ng-template Demo -->
      <section class="concept-card">
        <h2>2. ng-template</h2>
        <p>Template that's not rendered by default. Used with structural directives.</p>
        
        <div class="example-box">
          <button (click)="showTemplate = !showTemplate">Toggle Template</button>
          
          <!-- ng-template is NOT rendered automatically -->
          <ng-template #myTemplate>
            <p class="template-content">🎉 I'm from ng-template!</p>
          </ng-template>
          
          <!-- Render template using ngTemplateOutlet -->
          <ng-container *ngIf="showTemplate">
            <ng-container *ngTemplateOutlet="myTemplate"></ng-container>
          </ng-container>
        </div>
      </section>

      <!-- ng-container Demo -->
      <section class="concept-card">
        <h2>3. ng-container</h2>
        <p>Logical grouping without adding DOM element</p>
        
        <div class="example-box">
          <h4>Without ng-container (adds extra div):</h4>
          <code>&lt;div *ngIf="show"&gt;&lt;div *ngFor="let item of items"&gt;...&lt;/div&gt;&lt;/div&gt;</code>
          
          <h4>With ng-container (no extra DOM):</h4>
          <code>&lt;ng-container *ngIf="show"&gt;&lt;div *ngFor="let item of items"&gt;...&lt;/div&gt;&lt;/ng-container&gt;</code>
          
          <div class="live-demo">
            <ng-container *ngIf="items.length > 0">
              <span *ngFor="let item of items" class="item-badge">{{ item }}</span>
            </ng-container>
          </div>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>ng-content with select attribute for multi-slot: select="[slot=header]"</li>
          <li>ng-template is used by structural directives (*, ng-template syntax)</li>
          <li>ng-container doesn't create DOM element - inspect element to verify</li>
          <li>Use ngTemplateOutlet to render ng-template dynamically</li>
          <li>ContentChild/ContentChildren to access projected content</li>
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
    }
    .template-content {
      background: var(--accent-green);
      color: black;
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    code {
      display: block;
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.875rem;
      margin: 0.5rem 0;
      overflow-x: auto;
    }
    .live-demo { margin-top: 1rem; }
    .item-badge {
      display: inline-block;
      background: var(--accent-purple);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      margin-right: 0.5rem;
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
export class ContentProjectionDemoComponent {
  showTemplate = false;
  items = ['Angular', 'React', 'Vue'];
}

