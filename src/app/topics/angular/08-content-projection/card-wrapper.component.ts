import { Component } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  CARD WRAPPER - MULTI-SLOT CONTENT PROJECTION                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Demonstrates:                                                               ║
 * ║  - Multiple ng-content slots with select attribute                           ║
 * ║  - Default slot (ng-content without select)                                  ║
 * ║  - Attribute selector: select="[slot=header]"                                ║
 * ║  - Element selector: select="h3"                                             ║
 * ║  - Class selector: select=".footer"                                          ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-card-wrapper',
  template: `
    <div class="card-wrapper">
      <div class="card-header">
        <!-- Projects elements with slot="header" attribute -->
        <ng-content select="[slot=header]"></ng-content>
      </div>
      
      <div class="card-body">
        <!-- Default slot - projects content without specific slot -->
        <ng-content></ng-content>
      </div>
      
      <div class="card-footer">
        <!-- Projects elements with slot="footer" attribute -->
        <ng-content select="[slot=footer]"></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .card-wrapper {
      border: 2px solid var(--accent-purple);
      border-radius: 8px;
      overflow: hidden;
    }
    .card-header {
      background: var(--accent-purple);
      color: white;
      padding: 1rem;
    }
    .card-body {
      padding: 1rem;
      background: var(--bg-primary);
    }
    .card-footer {
      background: var(--bg-card);
      padding: 1rem;
      border-top: 1px solid var(--border-color);
    }
  `]
})
export class CardWrapperComponent {}

