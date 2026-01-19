import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-shell" [class.sidebar-collapsed]="!sidebarOpen">
      <!-- Top Header Bar (Always visible) -->
      <header class="top-header">
        <button class="toggle-btn" (click)="toggleSidebar()" [title]="sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'">
          <span class="toggle-icon" [class.collapsed]="!sidebarOpen">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12h18M3 6h18M3 18h18"/>
            </svg>
          </span>
        </button>
        <h1 class="header-title">🎯 Interview Playground</h1>
        <span class="header-subtitle">Angular 16</span>
      </header>

      <!-- Overlay for mobile -->
      <div class="overlay" 
           [class.visible]="sidebarOpen && isMobile" 
           (click)="closeSidebarMobile()">
      </div>

      <!-- Sidebar -->
      <nav class="sidebar" [class.open]="sidebarOpen">
        <div class="sidebar-header">
          <div class="logo-section">
            <span class="logo">🎯</span>
            <div class="logo-text" *ngIf="sidebarOpen">
              <h1>Interview Playground</h1>
              <p class="subtitle">Angular 16 Concepts</p>
            </div>
          </div>
        </div>
        
        <div class="nav-content">
          <div class="nav-section">
            <h3 *ngIf="sidebarOpen">Angular Core</h3>
            <h3 *ngIf="!sidebarOpen" class="collapsed-label">ANG</h3>
            <a routerLink="/angular/component" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Component' : ''">
              <span class="nav-icon">📦</span>
              <span class="nav-text" *ngIf="sidebarOpen">Component</span>
            </a>
            <a routerLink="/angular/directive" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Directive' : ''">
              <span class="nav-icon">🎯</span>
              <span class="nav-text" *ngIf="sidebarOpen">Directive</span>
            </a>
            <a routerLink="/angular/pipe" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Pipe' : ''">
              <span class="nav-icon">🔧</span>
              <span class="nav-text" *ngIf="sidebarOpen">Pipe</span>
            </a>
            <a routerLink="/angular/data-binding" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Data Binding' : ''">
              <span class="nav-icon">🔗</span>
              <span class="nav-text" *ngIf="sidebarOpen">Data Binding</span>
            </a>
            <a routerLink="/angular/parent-child" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Parent-Child Transfer' : ''">
              <span class="nav-icon">👨‍👧</span>
              <span class="nav-text" *ngIf="sidebarOpen">Parent-Child Transfer</span>
            </a>
            <a routerLink="/angular/shared-service" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Shared Service' : ''">
              <span class="nav-icon">🤝</span>
              <span class="nav-text" *ngIf="sidebarOpen">Shared Service</span>
            </a>
            <a routerLink="/angular/service" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Service' : ''">
              <span class="nav-icon">⚙️</span>
              <span class="nav-text" *ngIf="sidebarOpen">Service</span>
            </a>
            <a routerLink="/angular/content-projection" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'ng-content/template/container' : ''">
              <span class="nav-icon">📥</span>
              <span class="nav-text" *ngIf="sidebarOpen">ng-content/template</span>
            </a>
            <a routerLink="/angular/dynamic-forms" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Dynamic Forms' : ''">
              <span class="nav-icon">📝</span>
              <span class="nav-text" *ngIf="sidebarOpen">Dynamic Forms</span>
            </a>
            <a routerLink="/angular/forms" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Forms & FormBuilder' : ''">
              <span class="nav-icon">📋</span>
              <span class="nav-text" *ngIf="sidebarOpen">Forms & FormBuilder</span>
            </a>
            <a routerLink="/angular/interceptors" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Interceptors' : ''">
              <span class="nav-icon">🛡️</span>
              <span class="nav-text" *ngIf="sidebarOpen">Interceptors</span>
            </a>
            <a routerLink="/angular/routing-guards" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Routing & Guards' : ''">
              <span class="nav-icon">🚦</span>
              <span class="nav-text" *ngIf="sidebarOpen">Routing & Guards</span>
            </a>
            <a routerLink="/angular/renderer-host" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Renderer2 & Host' : ''">
              <span class="nav-icon">🎨</span>
              <span class="nav-text" *ngIf="sidebarOpen">Renderer2 & Host</span>
            </a>
            <a routerLink="/angular/signals" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Signals' : ''">
              <span class="nav-icon">📡</span>
              <span class="nav-text" *ngIf="sidebarOpen">Signals</span>
            </a>
            <a routerLink="/angular/optimization" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Optimization' : ''">
              <span class="nav-icon">⚡</span>
              <span class="nav-text" *ngIf="sidebarOpen">Optimization</span>
            </a>
            <a routerLink="/angular/memory-leak" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Memory Leak' : ''">
              <span class="nav-icon">🧹</span>
              <span class="nav-text" *ngIf="sidebarOpen">Memory Leak</span>
            </a>
          </div>

          <div class="nav-section">
            <h3 *ngIf="sidebarOpen">RxJS</h3>
            <h3 *ngIf="!sidebarOpen" class="collapsed-label">RxJS</h3>
            <a routerLink="/rxjs/basics" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'RxJS Basics' : ''">
              <span class="nav-icon">🌊</span>
              <span class="nav-text" *ngIf="sidebarOpen">RxJS Basics</span>
            </a>
            <a routerLink="/rxjs/observable-vs-promise" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Observable vs Promise' : ''">
              <span class="nav-icon">🔄</span>
              <span class="nav-text" *ngIf="sidebarOpen">Observable vs Promise</span>
            </a>
            <a routerLink="/rxjs/subject-vs-behavior" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Subject vs BehaviorSubject' : ''">
              <span class="nav-icon">📢</span>
              <span class="nav-text" *ngIf="sidebarOpen">Subject vs Behavior</span>
            </a>
            <a routerLink="/rxjs/observable-vs-subject" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Observable vs Subject' : ''">
              <span class="nav-icon">🎭</span>
              <span class="nav-text" *ngIf="sidebarOpen">Observable vs Subject</span>
            </a>
            <a routerLink="/rxjs/operators" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'RxJS Operators' : ''">
              <span class="nav-icon">🔀</span>
              <span class="nav-text" *ngIf="sidebarOpen">RxJS Operators</span>
            </a>
          </div>

          <div class="nav-section">
            <h3 *ngIf="sidebarOpen">NgRx</h3>
            <h3 *ngIf="!sidebarOpen" class="collapsed-label">NgRx</h3>
            <a routerLink="/ngrx/basics" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'NgRx Basics' : ''">
              <span class="nav-icon">🏪</span>
              <span class="nav-text" *ngIf="sidebarOpen">NgRx Basics</span>
            </a>
          </div>

          <div class="nav-section">
            <h3 *ngIf="sidebarOpen">JavaScript</h3>
            <h3 *ngIf="!sidebarOpen" class="collapsed-label">JS</h3>
            <a routerLink="/javascript/promise" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Promise' : ''">
              <span class="nav-icon">🤝</span>
              <span class="nav-text" *ngIf="sidebarOpen">Promise</span>
            </a>
            <a routerLink="/javascript/scope" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Scope' : ''">
              <span class="nav-icon">🔭</span>
              <span class="nav-text" *ngIf="sidebarOpen">Scope</span>
            </a>
            <a routerLink="/javascript/closure" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Closure' : ''">
              <span class="nav-icon">🔒</span>
              <span class="nav-text" *ngIf="sidebarOpen">Closure</span>
            </a>
            <a routerLink="/javascript/prototype" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Prototype' : ''">
              <span class="nav-icon">🧬</span>
              <span class="nav-text" *ngIf="sidebarOpen">Prototype</span>
            </a>
            <a routerLink="/javascript/timers" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'setTimeout & setInterval' : ''">
              <span class="nav-icon">⏱️</span>
              <span class="nav-text" *ngIf="sidebarOpen">Timers</span>
            </a>
            <a routerLink="/javascript/callback-hell" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Callback Hell' : ''">
              <span class="nav-icon">🔥</span>
              <span class="nav-text" *ngIf="sidebarOpen">Callback Hell</span>
            </a>
            <a routerLink="/javascript/iife" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'IIFE' : ''">
              <span class="nav-icon">⚡</span>
              <span class="nav-text" *ngIf="sidebarOpen">IIFE</span>
            </a>
            <a routerLink="/javascript/array-methods" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Destructuring & Arrays' : ''">
              <span class="nav-icon">📦</span>
              <span class="nav-text" *ngIf="sidebarOpen">Arrays & Destructuring</span>
            </a>
            <a routerLink="/javascript/hoisting" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Hoisting' : ''">
              <span class="nav-icon">⬆️</span>
              <span class="nav-text" *ngIf="sidebarOpen">Hoisting</span>
            </a>
            <a routerLink="/javascript/map-filter-reduce" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'map, filter, reduce' : ''">
              <span class="nav-icon">🗺️</span>
              <span class="nav-text" *ngIf="sidebarOpen">map, filter, reduce</span>
            </a>
            <a routerLink="/javascript/storage" routerLinkActive="active" (click)="onNavClick()" [title]="!sidebarOpen ? 'Local & Session Storage' : ''">
              <span class="nav-icon">💾</span>
              <span class="nav-text" *ngIf="sidebarOpen">Storage</span>
            </a>
          </div>
        </div>
      </nav>
      
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    /* ===== BASE LAYOUT ===== */
    .app-shell {
      display: flex;
      min-height: 100vh;
      padding-top: 56px;
    }

    /* ===== TOP HEADER BAR ===== */
    .top-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 56px;
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      padding: 0 1rem;
      gap: 0.75rem;
      z-index: 300;
    }

    .toggle-btn {
      background: transparent;
      border: 1px solid var(--border-color);
      width: 38px;
      height: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 8px;
      color: var(--text-secondary);
      transition: all 0.2s ease;
    }

    .toggle-btn:hover {
      background: var(--bg-card);
      color: var(--text-primary);
      border-color: var(--border-subtle);
    }

    .toggle-icon {
      display: flex;
      transition: transform 0.3s ease;
    }

    .toggle-icon.collapsed {
      transform: rotate(180deg);
    }

    .header-title {
      font-family: var(--font-display);
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    .header-subtitle {
      font-size: 0.75rem;
      color: var(--text-muted);
      padding: 0.2rem 0.5rem;
      background: var(--bg-card);
      border-radius: 4px;
      font-weight: 500;
    }

    /* ===== OVERLAY ===== */
    .overlay {
      display: none;
      position: fixed;
      top: 56px;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(4px);
      z-index: 150;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .overlay.visible {
      opacity: 1;
      pointer-events: auto;
    }

    /* ===== SIDEBAR ===== */
    .sidebar {
      width: 260px;
      min-width: 260px;
      background: var(--bg-secondary);
      border-right: 1px solid var(--border-color);
      position: fixed;
      top: 56px;
      left: 0;
      height: calc(100vh - 56px);
      overflow-y: auto;
      overflow-x: hidden;
      z-index: 200;
      transition: width 0.3s ease, min-width 0.3s ease, transform 0.3s ease;
    }

    .sidebar:not(.open) {
      width: 64px;
      min-width: 64px;
    }

    .sidebar-header {
      padding: 1rem;
      border-bottom: 1px solid var(--border-color);
    }

    .logo-section {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo {
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .logo-text h1 {
      font-family: var(--font-display);
      font-size: 0.95rem;
      font-weight: 700;
      white-space: nowrap;
    }

    .subtitle {
      color: var(--text-muted);
      font-size: 0.7rem;
      font-weight: 500;
      margin: 0;
      white-space: nowrap;
    }

    .nav-content {
      padding: 0.5rem;
    }

    .nav-section {
      margin-bottom: 1.25rem;
    }

    .nav-section h3 {
      font-family: var(--font-display);
      font-size: 0.6rem;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 0.4rem;
      letter-spacing: 0.08em;
      padding: 0.25rem 0.5rem;
      white-space: nowrap;
    }

    .nav-section h3.collapsed-label {
      text-align: center;
      padding: 0.25rem;
      font-size: 0.55rem;
    }

    .nav-section a {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.5rem;
      color: var(--text-secondary);
      text-decoration: none;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 500;
      transition: all 0.15s ease;
      margin-bottom: 2px;
      white-space: nowrap;
      overflow: hidden;
    }

    .nav-icon {
      font-size: 1rem;
      flex-shrink: 0;
      width: 24px;
      text-align: center;
    }

    .nav-text {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sidebar:not(.open) .nav-section a {
      justify-content: center;
      padding: 0.6rem 0.5rem;
    }

    .nav-section a:hover {
      background: var(--bg-card);
      color: var(--text-primary);
    }

    .nav-section a.active {
      background: var(--accent-blue);
      color: white;
      font-weight: 600;
    }

    /* ===== MAIN CONTENT ===== */
    .content {
      flex: 1;
      margin-left: 260px;
      padding: 2rem 2.5rem;
      max-width: 1100px;
      min-height: calc(100vh - 56px);
      transition: margin-left 0.3s ease;
    }

    .app-shell.sidebar-collapsed .content {
      margin-left: 64px;
    }

    /* ===== TABLET BREAKPOINT ===== */
    @media (max-width: 1024px) {
      .content {
        padding: 1.5rem;
        max-width: none;
      }
    }

    /* ===== MOBILE BREAKPOINT ===== */
    @media (max-width: 768px) {
      .header-title {
        font-size: 1rem;
      }

      .header-subtitle {
        display: none;
      }

      .overlay {
        display: block;
      }

      .sidebar {
        transform: translateX(-100%);
        width: 280px !important;
        min-width: 280px !important;
      }

      .sidebar.open {
        transform: translateX(0);
      }

      .sidebar:not(.open) {
        width: 280px !important;
        min-width: 280px !important;
      }

      /* Always show full nav on mobile when open */
      .sidebar .nav-text {
        display: inline !important;
      }

      .sidebar .logo-text {
        display: block !important;
      }

      .sidebar h3.collapsed-label {
        display: none !important;
      }

      .sidebar:not(.open) h3:not(.collapsed-label) {
        display: block !important;
      }

      .sidebar .nav-section a {
        justify-content: flex-start !important;
      }

      .content {
        margin-left: 0 !important;
        padding: 1.5rem 1rem;
      }
    }

    /* ===== SMALL MOBILE ===== */
    @media (max-width: 480px) {
      .top-header {
        padding: 0 0.75rem;
      }

      .header-title {
        font-size: 0.9rem;
      }

      .sidebar {
        width: 100% !important;
        max-width: none;
      }

      .content {
        padding: 1rem 0.75rem;
      }

      .nav-section a {
        padding: 0.6rem 0.75rem;
        font-size: 0.85rem;
      }
    }

    /* ===== SCROLLBAR FOR SIDEBAR ===== */
    .sidebar::-webkit-scrollbar {
      width: 4px;
    }

    .sidebar::-webkit-scrollbar-track {
      background: transparent;
    }

    .sidebar::-webkit-scrollbar-thumb {
      background: var(--border-color);
      border-radius: 2px;
    }

    .sidebar:hover::-webkit-scrollbar-thumb {
      background: var(--border-subtle);
    }
  `]
})
export class AppComponent {
  sidebarOpen = true;
  isMobile = false;

  constructor() {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkScreenSize();
  }

  private checkScreenSize(): void {
    this.isMobile = window.innerWidth <= 768;
    // Auto-collapse on mobile, auto-expand on desktop
    if (this.isMobile) {
      this.sidebarOpen = false;
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebarMobile(): void {
    if (this.isMobile) {
      this.sidebarOpen = false;
    }
  }

  onNavClick(): void {
    // Close sidebar on mobile after navigation
    if (this.isMobile) {
      this.sidebarOpen = false;
    }
  }
}
