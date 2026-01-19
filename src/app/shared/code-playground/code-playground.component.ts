import { Component, Input, Output, EventEmitter } from '@angular/core';

/**
 * Interactive Code Playground Component
 * Allows users to view, edit, and run JavaScript code
 */
@Component({
  selector: 'app-code-playground',
  template: `
    <div class="playground">
      <div class="playground-header">
        <span class="playground-title">
          <span class="icon">▶</span> {{ title }}
        </span>
        <div class="playground-actions">
          <button class="btn-reset" (click)="resetCode()" title="Reset to original">
            ↻ Reset
          </button>
          <button class="btn-run" (click)="runCode()" title="Run code (Ctrl+Enter)">
            ▶ Run
          </button>
        </div>
      </div>
      
      <div class="playground-body">
        <div class="code-section">
          <div class="section-label">Code</div>
          <textarea 
            #codeInput
            class="code-editor"
            [(ngModel)]="editableCode"
            (keydown.control.enter)="runCode()"
            spellcheck="false"
            [rows]="getLineCount()"
          ></textarea>
        </div>
        
        <div class="output-section">
          <div class="section-label">
            Output
            <span class="output-hint" *ngIf="!output">(Click Run to see results)</span>
          </div>
          <div class="output-area" [class.has-error]="hasError">
            <pre *ngIf="output">{{ output }}</pre>
            <span *ngIf="!output" class="output-placeholder">Results will appear here...</span>
          </div>
        </div>
      </div>
      
      <div class="playground-footer">
        <span class="hint">💡 Tip: Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to run</span>
      </div>
    </div>
  `,
  styles: [`
    .playground {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      overflow: hidden;
      margin: 1rem 0;
    }
    
    .playground-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1rem;
      background: var(--bg-elevated);
      border-bottom: 1px solid var(--border-color);
    }
    
    .playground-title {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 0.85rem;
      color: var(--text-primary);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .icon {
      color: var(--accent-green);
    }
    
    .playground-actions {
      display: flex;
      gap: 0.5rem;
    }
    
    .btn-run, .btn-reset {
      font-family: var(--font-body);
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.4rem 0.85rem;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    
    .btn-run {
      background: var(--accent-green);
      color: black;
    }
    
    .btn-run:hover {
      background: #2dd4bf;
      transform: translateY(-1px);
    }
    
    .btn-reset {
      background: var(--bg-secondary);
      color: var(--text-secondary);
      border: 1px solid var(--border-color);
    }
    
    .btn-reset:hover {
      background: var(--bg-card);
      color: var(--text-primary);
    }
    
    .playground-body {
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 200px;
    }
    
    .code-section, .output-section {
      padding: 0.75rem;
    }
    
    .code-section {
      border-right: 1px solid var(--border-color);
    }
    
    .section-label {
      font-family: var(--font-display);
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
      margin-bottom: 0.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .output-hint {
      font-weight: 400;
      text-transform: none;
      letter-spacing: normal;
      font-size: 0.7rem;
    }
    
    .code-editor {
      width: 100%;
      min-height: 150px;
      padding: 0.75rem;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      color: var(--text-primary);
      font-family: var(--font-code);
      font-size: 0.8rem;
      line-height: 1.6;
      resize: vertical;
      outline: none;
      transition: border-color 0.15s ease;
    }
    
    .code-editor:focus {
      border-color: var(--accent-blue);
    }
    
    .output-area {
      min-height: 150px;
      padding: 0.75rem;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      font-family: var(--font-code);
      font-size: 0.8rem;
      line-height: 1.6;
      overflow: auto;
    }
    
    .output-area.has-error {
      border-color: var(--accent-red);
      background: rgba(239, 68, 68, 0.1);
    }
    
    .output-area.has-error pre {
      color: var(--accent-red);
    }
    
    .output-area pre {
      margin: 0;
      white-space: pre-wrap;
      word-break: break-word;
      color: var(--accent-green);
    }
    
    .output-placeholder {
      color: var(--text-muted);
      font-style: italic;
    }
    
    .playground-footer {
      padding: 0.5rem 1rem;
      background: var(--bg-secondary);
      border-top: 1px solid var(--border-color);
    }
    
    .hint {
      font-size: 0.7rem;
      color: var(--text-muted);
    }
    
    kbd {
      display: inline-block;
      padding: 0.1rem 0.4rem;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 4px;
      font-family: var(--font-code);
      font-size: 0.65rem;
    }
    
    /* ===== TABLET ===== */
    @media (max-width: 900px) {
      .playground-body {
        grid-template-columns: 1fr;
      }
      .code-section {
        border-right: none;
        border-bottom: 1px solid var(--border-color);
      }
    }

    /* ===== MOBILE ===== */
    @media (max-width: 600px) {
      .playground {
        border-radius: 8px;
        margin: 0.75rem 0;
      }
      
      .playground-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.75rem;
      }
      
      .playground-title {
        font-size: 0.8rem;
      }
      
      .playground-actions {
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.5rem;
      }
      
      .btn-run, .btn-reset {
        padding: 0.6rem;
        font-size: 0.8rem;
        text-align: center;
      }
      
      .code-section, .output-section {
        padding: 0.5rem;
      }
      
      .code-editor {
        font-size: 0.75rem;
        min-height: 120px;
        padding: 0.5rem;
      }
      
      .output-area {
        min-height: 100px;
        font-size: 0.75rem;
        padding: 0.5rem;
      }
      
      .playground-footer {
        padding: 0.5rem 0.75rem;
      }
      
      .hint {
        font-size: 0.65rem;
      }
      
      kbd {
        padding: 0.05rem 0.3rem;
        font-size: 0.6rem;
      }
    }
  `]
})
export class CodePlaygroundComponent {
  @Input() title = 'JavaScript Playground';
  @Input() initialCode = '// Write your code here\nconsole.log("Hello World!");';
  @Output() codeExecuted = new EventEmitter<{ code: string; output: string }>();
  
  editableCode = '';
  output = '';
  hasError = false;
  
  ngOnInit(): void {
    this.editableCode = this.initialCode;
  }
  
  ngOnChanges(): void {
    if (!this.editableCode) {
      this.editableCode = this.initialCode;
    }
  }
  
  runCode(): void {
    this.output = '';
    this.hasError = false;
    
    // Capture console.log outputs
    const logs: string[] = [];
    const originalConsole = {
      log: console.log,
      error: console.error,
      warn: console.warn
    };
    
    console.log = (...args) => {
      logs.push(args.map(arg => this.formatOutput(arg)).join(' '));
    };
    console.error = (...args) => {
      logs.push('❌ ' + args.map(arg => this.formatOutput(arg)).join(' '));
    };
    console.warn = (...args) => {
      logs.push('⚠️ ' + args.map(arg => this.formatOutput(arg)).join(' '));
    };
    
    try {
      // Execute the code
      const result = new Function(this.editableCode)();
      
      // Add return value if any
      if (result !== undefined) {
        logs.push('→ ' + this.formatOutput(result));
      }
      
      this.output = logs.join('\n') || '✓ Code executed successfully (no output)';
    } catch (error: any) {
      this.hasError = true;
      this.output = `❌ Error: ${error.message}`;
    } finally {
      // Restore original console
      console.log = originalConsole.log;
      console.error = originalConsole.error;
      console.warn = originalConsole.warn;
    }
    
    this.codeExecuted.emit({ code: this.editableCode, output: this.output });
  }
  
  resetCode(): void {
    this.editableCode = this.initialCode;
    this.output = '';
    this.hasError = false;
  }
  
  getLineCount(): number {
    return Math.max(8, (this.editableCode.match(/\n/g) || []).length + 2);
  }
  
  private formatOutput(value: any): string {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'object') {
      try {
        return JSON.stringify(value, null, 2);
      } catch {
        return String(value);
      }
    }
    return String(value);
  }
}

