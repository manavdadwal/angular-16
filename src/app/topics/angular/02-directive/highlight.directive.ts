import { Directive, ElementRef, HostListener, Input } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  CUSTOM ATTRIBUTE DIRECTIVE                                                  ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Key concepts:                                                               ║
 * ║  - @Directive decorator with selector                                        ║
 * ║  - ElementRef to access the host element                                     ║
 * ║  - @HostListener to listen to host events                                    ║
 * ║  - @Input for configurable values                                            ║
 * ║                                                                              ║
 * ║  Usage: <p appHighlight highlightColor="yellow">Text</p>                     ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective {
  @Input() highlightColor = 'var(--accent-green)';

  constructor(private el: ElementRef) {
    // TODO: ElementRef gives direct access to host DOM element
    // el.nativeElement is the actual DOM element
  }

  @HostListener('mouseenter') onMouseEnter() {
    // TODO: Change background on hover
    this.highlight(this.highlightColor);
  }

  @HostListener('mouseleave') onMouseLeave() {
    // TODO: Remove highlight on mouse leave
    this.highlight('');
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
    this.el.nativeElement.style.transition = 'background-color 0.3s';
    this.el.nativeElement.style.padding = color ? '0.25rem' : '0';
    this.el.nativeElement.style.borderRadius = '4px';
  }
}

