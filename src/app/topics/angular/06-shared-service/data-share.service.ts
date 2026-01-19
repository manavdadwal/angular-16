import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  SHARED SERVICE FOR COMPONENT COMMUNICATION                                  ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Pattern: Observable Data Service                                            ║
 * ║                                                                              ║
 * ║  Key points:                                                                 ║
 * ║  - BehaviorSubject requires initial value                                    ║
 * ║  - Expose as Observable using .asObservable() for encapsulation              ║
 * ║  - Only service can call .next() to update value                             ║
 * ║  - Components subscribe to get updates                                       ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Injectable({
  providedIn: 'root' // Singleton - same instance across the app
})
export class DataShareService {
  // Private BehaviorSubject with initial value
  private messageSource = new BehaviorSubject<string>('Initial Message');
  
  // Public Observable - components subscribe to this
  // Using asObservable() prevents external .next() calls
  message$ = this.messageSource.asObservable();

  // Method to update the value
  updateMessage(message: string): void {
    this.messageSource.next(message);
  }

  // Get current value synchronously (when needed)
  getCurrentValue(): string {
    return this.messageSource.getValue();
  }
}

