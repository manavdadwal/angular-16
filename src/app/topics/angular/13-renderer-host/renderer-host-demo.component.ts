import { Component, ElementRef, HostBinding, HostListener, Renderer2 } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: Renderer2, @HostListener, @HostBinding                     ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Renderer2:                                                                  ║
 * ║  - Safe way to manipulate DOM (works with SSR)                               ║
 * ║  - Alternative to direct DOM manipulation                                    ║
 * ║  - Methods: createElement, appendChild, setStyle, addClass, etc.             ║
 * ║                                                                              ║
 * ║  @HostListener:                                                              ║
 * ║  - Listen to events on the host element                                      ║
 * ║  - Can listen to window/document events too                                  ║
 * ║                                                                              ║
 * ║  @HostBinding:                                                               ║
 * ║  - Bind host element properties/attributes                                   ║
 * ║  - Dynamically set classes, styles, attributes                               ║
 * ║                                                                              ║
 * ║  Why Renderer2 over ElementRef.nativeElement?                                ║
 * ║  - Platform agnostic (works with SSR, Web Workers)                           ║
 * ║  - Security (no XSS via innerHTML)                                           ║
 * ║  - Abstraction layer for DOM operations                                      ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-renderer-host-demo',
  template: `
    <div class="demo-container">
      <h1>🎨 Renderer2, @HostListener, @HostBinding</h1>
      <span class="tag angular">Angular Core</span>
      
      <section class="concept-card">
        <h2>Renderer2</h2>
        <p>Safe DOM manipulation service for platform-agnostic code</p>
        
        <div class="example-box">
          <div #targetElement class="target-box">Target Element</div>
          <div class="button-group">
            <button (click)="changeColor()">Change Color</button>
            <button (click)="addClass()">Add Class</button>
            <button (click)="addChild()">Add Child</button>
          </div>
          
          <h4>Common Renderer2 Methods:</h4>
          <ul>
            <li><code>setStyle(el, 'color', 'red')</code></li>
            <li><code>addClass(el, 'highlight')</code></li>
            <li><code>removeClass(el, 'highlight')</code></li>
            <li><code>setAttribute(el, 'data-id', '123')</code></li>
            <li><code>createElement('div')</code></li>
            <li><code>appendChild(parent, child)</code></li>
          </ul>
        </div>
      </section>

      <section class="concept-card">
        <h2>@HostListener</h2>
        <p>Listen to host element or window/document events</p>
        
        <div class="example-box">
          <p>Move your mouse around this card!</p>
          <p>Mouse position: <strong>X: {{ mouseX }}, Y: {{ mouseY }}</strong></p>
          <p>Window width: <strong>{{ windowWidth }}px</strong> (resize window to see)</p>
        </div>
      </section>

      <section class="concept-card" [class.highlighted]="isHighlighted">
        <h2>@HostBinding</h2>
        <p>Bind properties to the host element dynamically</p>
        
        <div class="example-box">
          <button (click)="toggleHighlight()">Toggle Host Highlight</button>
          <p>Host class 'highlighted': <strong>{{ isHighlighted }}</strong></p>
          
          <h4>Example @HostBinding usages:</h4>
          <code>@HostBinding('class.active') isActive = true;</code>
          <code>@HostBinding('style.backgroundColor') bgColor = 'red';</code>
          <code>@HostBinding('attr.role') role = 'button';</code>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Use Renderer2 instead of direct DOM manipulation for SSR compatibility</li>
          <li>@HostListener('window:resize') listens to window resize</li>
          <li>@HostBinding can bind class, style, attribute, or any property</li>
          <li>ElementRef.nativeElement gives direct DOM access (use carefully)</li>
          <li>In directives, host refers to the element directive is applied to</li>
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
      transition: all 0.3s ease;
    }
    .concept-card.highlighted {
      border-color: var(--accent-green);
      box-shadow: 0 0 20px rgba(63, 185, 80, 0.3);
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .target-box {
      background: var(--bg-primary);
      padding: 1rem;
      border-radius: 6px;
      text-align: center;
      margin-bottom: 1rem;
      transition: all 0.3s ease;
    }
    .button-group {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    button {
      background: var(--accent-blue);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
    }
    code {
      display: block;
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.8rem;
      margin: 0.25rem 0;
    }
    ul { margin-top: 1rem; }
    li { margin-bottom: 0.5rem; }
    .interview-tips {
      background: linear-gradient(135deg, var(--bg-card), var(--bg-secondary));
      border: 1px solid var(--accent-orange);
      border-radius: 8px;
      padding: 1.5rem;
    }
    .interview-tips h2 { color: var(--accent-orange); }
  `]
})
export class RendererHostDemoComponent {
  mouseX = 0;
  mouseY = 0;
  windowWidth = 0;
  isHighlighted = false;

  constructor(
    private renderer: Renderer2,
    private el: ElementRef
  ) {
    this.windowWidth = window.innerWidth;
  }

  // @HostListener - Listen to host element mousemove
  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;
  }

  // @HostListener - Listen to window resize
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.windowWidth = (event.target as Window).innerWidth;
  }

  // Renderer2 examples
  changeColor(): void {
    const target = this.el.nativeElement.querySelector('.target-box');
    // TODO: Use Renderer2 to set style
    this.renderer.setStyle(target, 'backgroundColor', this.getRandomColor());
    this.renderer.setStyle(target, 'color', 'white');
  }

  addClass(): void {
    const target = this.el.nativeElement.querySelector('.target-box');
    // TODO: Use Renderer2 to add/remove class
    this.renderer.addClass(target, 'pulse');
    setTimeout(() => this.renderer.removeClass(target, 'pulse'), 1000);
  }

  addChild(): void {
    const target = this.el.nativeElement.querySelector('.target-box');
    // TODO: Use Renderer2 to create and append element
    const span = this.renderer.createElement('span');
    const text = this.renderer.createText(' ✨');
    this.renderer.appendChild(span, text);
    this.renderer.appendChild(target, span);
  }

  toggleHighlight(): void {
    this.isHighlighted = !this.isHighlighted;
  }

  private getRandomColor(): string {
    const colors = ['#f85149', '#58a6ff', '#3fb950', '#a371f7', '#d29922'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
}

