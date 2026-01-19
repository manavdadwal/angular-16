import { Component, OnInit } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: LOCAL STORAGE & SESSION STORAGE                            ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  WEB STORAGE API - Store data in browser                                     ║
 * ║                                                                              ║
 * ║  localStorage:                                                               ║
 * ║  - Persists even after browser closes                                        ║
 * ║  - No expiration                                                             ║
 * ║  - ~5-10MB limit per origin                                                  ║
 * ║                                                                              ║
 * ║  sessionStorage:                                                             ║
 * ║  - Cleared when tab/window closes                                            ║
 * ║  - Per-tab isolation                                                         ║
 * ║  - ~5-10MB limit per origin                                                  ║
 * ║                                                                              ║
 * ║  COMMON METHODS:                                                             ║
 * ║  setItem(key, value), getItem(key), removeItem(key), clear()                 ║
 * ║                                                                              ║
 * ║  NOTE: Values must be strings! Use JSON.stringify/parse for objects          ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-storage-demo',
  template: `
    <div class="demo-container">
      <h1>💾 Local Storage & Session Storage</h1>
      <span class="tag javascript">JavaScript</span>
      
      <section class="concept-card">
        <h2>localStorage vs sessionStorage</h2>
        <table class="comparison-table">
          <tr>
            <th>Feature</th>
            <th>localStorage</th>
            <th>sessionStorage</th>
          </tr>
          <tr>
            <td>Persistence</td>
            <td>Forever (until cleared)</td>
            <td>Until tab closes</td>
          </tr>
          <tr>
            <td>Scope</td>
            <td>All tabs (same origin)</td>
            <td>Single tab only</td>
          </tr>
          <tr>
            <td>Size</td>
            <td>~5-10MB</td>
            <td>~5-10MB</td>
          </tr>
          <tr>
            <td>Use Case</td>
            <td>User preferences, themes</td>
            <td>Form data, temp state</td>
          </tr>
        </table>
      </section>

      <section class="concept-card">
        <h2>API Methods</h2>
        <pre><code>// Store string
localStorage.setItem('name', 'John');

// Retrieve
const name = localStorage.getItem('name');

// Store object (must stringify!)
const user = {{ '{' }} name: 'John', age: 30 {{ '}' }};
localStorage.setItem('user', JSON.stringify(user));

// Retrieve object (must parse!)
const stored = JSON.parse(localStorage.getItem('user'));

// Remove single item
localStorage.removeItem('name');

// Clear all
localStorage.clear();</code></pre>
      </section>

      <section class="concept-card">
        <h2>Live Demo - localStorage</h2>
        <div class="demo-box">
          <div class="input-group">
            <input [(ngModel)]="localKey" placeholder="Key" [value]="localKey">
            <input [(ngModel)]="localValue" placeholder="Value" [value]="localValue">
          </div>
          <div class="button-group">
            <button (click)="setLocal()">Set</button>
            <button (click)="getLocal()">Get</button>
            <button (click)="removeLocal()">Remove</button>
            <button (click)="clearLocal()" class="danger">Clear All</button>
          </div>
          <p class="result">{{ localResult }}</p>
          
          <h4>Current localStorage:</h4>
          <ul class="storage-list">
            <li *ngFor="let item of localItems">
              <strong>{{ item.key }}:</strong> {{ item.value }}
            </li>
            <li *ngIf="localItems.length === 0">Empty</li>
          </ul>
        </div>
      </section>

      <section class="concept-card">
        <h2>Live Demo - sessionStorage</h2>
        <div class="demo-box">
          <div class="input-group">
            <input [(ngModel)]="sessionKey" placeholder="Key">
            <input [(ngModel)]="sessionValue" placeholder="Value">
          </div>
          <div class="button-group">
            <button (click)="setSession()">Set</button>
            <button (click)="getSession()">Get</button>
            <button (click)="removeSession()">Remove</button>
          </div>
          <p class="result">{{ sessionResult }}</p>
          
          <h4>Current sessionStorage:</h4>
          <ul class="storage-list">
            <li *ngFor="let item of sessionItems">
              <strong>{{ item.key }}:</strong> {{ item.value }}
            </li>
            <li *ngIf="sessionItems.length === 0">Empty</li>
          </ul>
        </div>
      </section>

      <section class="concept-card">
        <h2>Storage vs Cookies</h2>
        <table class="comparison-table">
          <tr>
            <th></th>
            <th>Web Storage</th>
            <th>Cookies</th>
          </tr>
          <tr>
            <td>Size</td>
            <td>5-10MB</td>
            <td>~4KB</td>
          </tr>
          <tr>
            <td>Sent with requests</td>
            <td>❌ No</td>
            <td>✅ Yes (auto)</td>
          </tr>
          <tr>
            <td>Expiration</td>
            <td>Manual / Tab close</td>
            <td>Configurable</td>
          </tr>
          <tr>
            <td>Access</td>
            <td>Client-side only</td>
            <td>Server + Client</td>
          </tr>
        </table>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Always use JSON.stringify/parse for objects</li>
          <li>localStorage persists, sessionStorage clears on tab close</li>
          <li>Both are synchronous and block main thread</li>
          <li>Data is stored as strings only</li>
          <li>Cannot be accessed cross-origin (same-origin policy)</li>
          <li>Use cookies when server needs the data automatically</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 800px; }
    h1 { margin-bottom: 0.5rem; }
    .tag.javascript { background: var(--accent-orange); }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-orange); margin-bottom: 0.5rem; }
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
    }
    .comparison-table th, .comparison-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .comparison-table th { background: var(--bg-secondary); }
    pre {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      overflow-x: auto;
      margin-top: 0.5rem;
    }
    code { font-size: 0.8rem; }
    .demo-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .input-group {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    input {
      flex: 1;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      padding: 0.5rem;
      border-radius: 4px;
      color: var(--text-primary);
    }
    .button-group {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    button {
      background: var(--accent-orange);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
    }
    button.danger {
      background: var(--accent-red);
    }
    .result {
      margin-top: 0.5rem;
      font-family: 'JetBrains Mono', monospace;
      color: var(--accent-green);
    }
    .storage-list {
      background: var(--bg-primary);
      padding: 1rem;
      border-radius: 4px;
      margin-top: 0.5rem;
      list-style: none;
    }
    .storage-list li {
      padding: 0.25rem 0;
      border-bottom: 1px solid var(--border-color);
    }
    .storage-list li:last-child { border-bottom: none; }
    h4 { margin-top: 1rem; color: var(--text-secondary); }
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
export class StorageDemoComponent implements OnInit {
  localKey = 'demo';
  localValue = 'Hello LocalStorage!';
  localResult = '';
  localItems: Array<{ key: string; value: string }> = [];

  sessionKey = 'session';
  sessionValue = 'Hello SessionStorage!';
  sessionResult = '';
  sessionItems: Array<{ key: string; value: string }> = [];

  ngOnInit(): void {
    this.refreshStorageDisplay();
  }

  // localStorage methods
  setLocal(): void {
    localStorage.setItem(this.localKey, this.localValue);
    this.localResult = `Set: ${this.localKey} = ${this.localValue}`;
    this.refreshStorageDisplay();
  }

  getLocal(): void {
    const value = localStorage.getItem(this.localKey);
    this.localResult = value ? `Got: ${value}` : 'Key not found';
  }

  removeLocal(): void {
    localStorage.removeItem(this.localKey);
    this.localResult = `Removed: ${this.localKey}`;
    this.refreshStorageDisplay();
  }

  clearLocal(): void {
    localStorage.clear();
    this.localResult = 'Cleared all localStorage!';
    this.refreshStorageDisplay();
  }

  // sessionStorage methods
  setSession(): void {
    sessionStorage.setItem(this.sessionKey, this.sessionValue);
    this.sessionResult = `Set: ${this.sessionKey} = ${this.sessionValue}`;
    this.refreshStorageDisplay();
  }

  getSession(): void {
    const value = sessionStorage.getItem(this.sessionKey);
    this.sessionResult = value ? `Got: ${value}` : 'Key not found';
  }

  removeSession(): void {
    sessionStorage.removeItem(this.sessionKey);
    this.sessionResult = `Removed: ${this.sessionKey}`;
    this.refreshStorageDisplay();
  }

  private refreshStorageDisplay(): void {
    // Refresh localStorage items
    this.localItems = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        this.localItems.push({ key, value: localStorage.getItem(key) || '' });
      }
    }

    // Refresh sessionStorage items
    this.sessionItems = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key) {
        this.sessionItems.push({ key, value: sessionStorage.getItem(key) || '' });
      }
    }
  }
}

