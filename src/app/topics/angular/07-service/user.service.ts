import { Injectable } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  EXAMPLE SERVICE                                                             ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  This service demonstrates:                                                  ║
 * ║  - @Injectable() decorator                                                   ║
 * ║  - providedIn: 'root' for app-wide singleton                                 ║
 * ║  - Encapsulated business logic                                               ║
 * ║  - Data management separate from components                                  ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Injectable({
  providedIn: 'root' // Tree-shakable, app-wide singleton
})
export class UserService {
  private users = [
    { name: 'John Doe', email: 'john@example.com' },
    { name: 'Jane Smith', email: 'jane@example.com' },
    { name: 'Bob Wilson', email: 'bob@example.com' }
  ];

  getUsers(): Array<{ name: string; email: string }> {
    // TODO: In real app, this would call HTTP API
    return [...this.users]; // Return copy to prevent mutation
  }

  addUser(user: { name: string; email: string }): void {
    this.users.push(user);
  }

  // TODO: Add more CRUD operations as needed
}

