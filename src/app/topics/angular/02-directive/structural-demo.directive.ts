import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  CUSTOM STRUCTURAL DIRECTIVE                                                 ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Key concepts:                                                               ║
 * ║  - TemplateRef: Reference to the template (the content inside * directive)   ║
 * ║  - ViewContainerRef: Container where we can insert/remove views              ║
 * ║  - createEmbeddedView(): Adds the template to DOM                            ║
 * ║  - clear(): Removes all views from container                                 ║
 * ║                                                                              ║
 * ║  The asterisk (*) is syntactic sugar:                                        ║
 * ║  *appStructuralDemo="condition" becomes:                                     ║
 * ║  <ng-template [appStructuralDemo]="condition">...</ng-template>              ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Directive({
  selector: '[appStructuralDemo]'
})
export class StructuralDemoDirective {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appStructuralDemo(condition: boolean) {
    // TODO: Implement show/hide logic similar to ngIf
    if (condition && !this.hasView) {
      // Create and insert the template into the DOM
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!condition && this.hasView) {
      // Remove the template from DOM
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}

