import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: FORMS, FORMBUILDER, FORMGROUP                              ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  TWO TYPES OF FORMS:                                                         ║
 * ║                                                                              ║
 * ║  1. TEMPLATE-DRIVEN FORMS:                                                   ║
 * ║     - Uses FormsModule                                                       ║
 * ║     - ngModel for two-way binding                                            ║
 * ║     - Form controls created automatically from template                      ║
 * ║     - Good for simple forms                                                  ║
 * ║                                                                              ║
 * ║  2. REACTIVE FORMS:                                                          ║
 * ║     - Uses ReactiveFormsModule                                               ║
 * ║     - FormGroup, FormControl, FormArray                                      ║
 * ║     - Form model defined in component class                                  ║
 * ║     - Better for complex forms, testing, validation                          ║
 * ║                                                                              ║
 * ║  FORMBUILDER:                                                                ║
 * ║     - Service to create form controls with less boilerplate                  ║
 * ║     - fb.group(), fb.control(), fb.array()                                   ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-forms-demo',
  template: `
    <div class="demo-container">
      <h1>📋 Forms, FormBuilder, FormGroup</h1>
      <span class="tag angular">Angular Core</span>
      
      <div class="forms-comparison">
        <!-- Template-Driven Form -->
        <section class="concept-card">
          <h2>1. Template-Driven Form</h2>
          <p>Form logic in template, uses ngModel</p>
          
          <form #templateForm="ngForm" class="example-box">
            <div class="form-field">
              <label>Email:</label>
              <input 
                name="email" 
                [(ngModel)]="templateFormData.email" 
                required 
                email
                #emailInput="ngModel"
              >
              <span *ngIf="emailInput.invalid && emailInput.touched" class="error">
                Valid email required
              </span>
            </div>
            
            <div class="form-field">
              <label>Password:</label>
              <input 
                type="password" 
                name="password" 
                [(ngModel)]="templateFormData.password"
                required
                minlength="6"
              >
            </div>
            
            <p class="form-status">
              Form Valid: <strong>{{ templateForm.valid }}</strong>
            </p>
          </form>
        </section>

        <!-- Reactive Form -->
        <section class="concept-card">
          <h2>2. Reactive Form (FormBuilder)</h2>
          <p>Form logic in component, more control</p>
          
          <form [formGroup]="reactiveForm" class="example-box">
            <div class="form-field">
              <label>Email:</label>
              <input formControlName="email">
              <span *ngIf="reactiveForm.get('email')?.invalid && reactiveForm.get('email')?.touched" class="error">
                Valid email required
              </span>
            </div>
            
            <div class="form-field">
              <label>Password:</label>
              <input type="password" formControlName="password">
            </div>
            
            <!-- Nested FormGroup -->
            <div formGroupName="address" class="nested-group">
              <h4>Address (Nested FormGroup)</h4>
              <input formControlName="city" placeholder="City">
              <input formControlName="zip" placeholder="ZIP">
            </div>
            
            <p class="form-status">
              Form Valid: <strong>{{ reactiveForm.valid }}</strong>
            </p>
          </form>
          
          <div class="output">
            <pre>{{ reactiveForm.value | json }}</pre>
          </div>
        </section>
      </div>

      <section class="concept-card">
        <h2>Comparison</h2>
        <table class="comparison-table">
          <tr>
            <th></th>
            <th>Template-Driven</th>
            <th>Reactive</th>
          </tr>
          <tr>
            <td>Module</td>
            <td>FormsModule</td>
            <td>ReactiveFormsModule</td>
          </tr>
          <tr>
            <td>Form Model</td>
            <td>Template (implicit)</td>
            <td>Component (explicit)</td>
          </tr>
          <tr>
            <td>Data Flow</td>
            <td>Async</td>
            <td>Sync</td>
          </tr>
          <tr>
            <td>Testing</td>
            <td>Harder</td>
            <td>Easier</td>
          </tr>
          <tr>
            <td>Best For</td>
            <td>Simple forms</td>
            <td>Complex forms</td>
          </tr>
        </table>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>Reactive forms are more testable - no DOM needed</li>
          <li>FormBuilder is just a convenience service for creating forms</li>
          <li>Validators can be built-in or custom</li>
          <li>Use patchValue() for partial updates, setValue() for full updates</li>
          <li>FormGroup.get('controlName') to access nested controls</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .demo-container { max-width: 900px; }
    h1 { margin-bottom: 0.5rem; }
    .forms-comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .concept-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; font-size: 1.1rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .form-field { margin-bottom: 1rem; }
    .form-field label { display: block; margin-bottom: 0.25rem; font-size: 0.875rem; }
    input {
      width: 100%;
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      padding: 0.5rem;
      border-radius: 4px;
      color: var(--text-primary);
    }
    .error { color: var(--accent-red); font-size: 0.75rem; }
    .nested-group {
      background: var(--bg-primary);
      padding: 0.75rem;
      border-radius: 4px;
      margin-top: 0.5rem;
    }
    .nested-group h4 { margin-bottom: 0.5rem; font-size: 0.875rem; }
    .nested-group input { margin-bottom: 0.5rem; }
    .form-status { 
      margin-top: 0.5rem; 
      font-size: 0.875rem; 
      color: var(--text-secondary); 
    }
    .output {
      background: var(--bg-primary);
      padding: 0.5rem;
      border-radius: 4px;
      margin-top: 0.5rem;
    }
    pre { font-size: 0.75rem; }
    .comparison-table {
      width: 100%;
      border-collapse: collapse;
    }
    .comparison-table th, .comparison-table td {
      padding: 0.75rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .comparison-table th { background: var(--bg-secondary); }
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
export class FormsDemoComponent implements OnInit {
  // Template-Driven Form Data
  templateFormData = { email: '', password: '' };
  
  // Reactive Form
  reactiveForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // TODO: Create reactive form using FormBuilder
    this.reactiveForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      address: this.fb.group({
        city: [''],
        zip: ['']
      })
    });
  }
}

