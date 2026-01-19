import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  INTERVIEW TOPIC: DYNAMIC FORMS / DYNAMIC TABLES                             ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  KEY CONCEPTS:                                                               ║
 * ║                                                                              ║
 * ║  FormArray:                                                                  ║
 * ║  - Array of FormControls or FormGroups                                       ║
 * ║  - Can dynamically add/remove controls                                       ║
 * ║  - Useful for lists, repeated form sections                                  ║
 * ║                                                                              ║
 * ║  Dynamic Form Generation:                                                    ║
 * ║  - Generate forms from configuration/metadata                                ║
 * ║  - Useful for admin panels, survey builders                                  ║
 * ║                                                                              ║
 * ║  Dynamic Table:                                                              ║
 * ║  - Render table columns from configuration                                   ║
 * ║  - Add/remove rows dynamically                                               ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Component({
  selector: 'app-dynamic-forms-demo',
  template: `
    <div class="demo-container">
      <h1>📝 Dynamic Forms & Tables</h1>
      <span class="tag angular">Angular Core</span>
      
      <!-- Dynamic Form with FormArray -->
      <section class="concept-card">
        <h2>1. FormArray - Dynamic Form Fields</h2>
        <p>Add/remove form fields dynamically using FormArray</p>
        
        <form [formGroup]="userForm" class="example-box">
          <div class="form-field">
            <label>Name:</label>
            <input formControlName="name" placeholder="Enter name">
          </div>
          
          <div class="form-array-section">
            <h4>Skills (FormArray):</h4>
            <div formArrayName="skills">
              <div *ngFor="let skill of skills.controls; let i = index" class="skill-row">
                <input [formControlName]="i" placeholder="Enter skill">
                <button type="button" (click)="removeSkill(i)" class="btn-remove">✕</button>
              </div>
            </div>
            <button type="button" (click)="addSkill()" class="btn-add">+ Add Skill</button>
          </div>
          
          <button type="submit" (click)="onSubmit()">Submit</button>
        </form>
        
        <div class="output">
          <h4>Form Value:</h4>
          <pre>{{ userForm.value | json }}</pre>
        </div>
      </section>

      <!-- Dynamic Table -->
      <section class="concept-card">
        <h2>2. Dynamic Table</h2>
        <p>Render table with dynamic columns and editable rows</p>
        
        <div class="example-box">
          <table class="dynamic-table">
            <thead>
              <tr>
                <th *ngFor="let col of tableColumns">{{ col.header }}</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let row of tableData; let i = index">
                <td *ngFor="let col of tableColumns">
                  <input [(ngModel)]="$any(row)[col.field]">
                </td>
                <td>
                  <button (click)="removeRow(i)" class="btn-remove">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
          <button (click)="addRow()" class="btn-add">+ Add Row</button>
        </div>
      </section>

      <section class="interview-tips">
        <h2>💡 Interview Tips</h2>
        <ul>
          <li>FormArray.push() to add, removeAt(index) to remove</li>
          <li>Access FormArray: this.form.get('items') as FormArray</li>
          <li>Use trackBy with *ngFor for better performance</li>
          <li>FormArray can contain FormGroups for complex nested structures</li>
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
    }
    .concept-card h2 { color: var(--accent-blue); margin-bottom: 0.5rem; }
    .example-box {
      background: var(--bg-secondary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    .form-field { margin-bottom: 1rem; }
    .form-field label { display: block; margin-bottom: 0.25rem; }
    input {
      background: var(--bg-primary);
      border: 1px solid var(--border-color);
      padding: 0.5rem;
      border-radius: 4px;
      color: var(--text-primary);
      width: 200px;
    }
    .skill-row {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .btn-add {
      background: var(--accent-green);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      margin-top: 0.5rem;
    }
    .btn-remove {
      background: var(--accent-red);
      color: white;
      border: none;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      cursor: pointer;
    }
    button[type="submit"] {
      background: var(--accent-blue);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      margin-top: 1rem;
    }
    .output {
      background: var(--bg-primary);
      padding: 1rem;
      border-radius: 6px;
      margin-top: 1rem;
    }
    pre { font-size: 0.875rem; overflow-x: auto; }
    .dynamic-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 1rem;
    }
    .dynamic-table th, .dynamic-table td {
      padding: 0.5rem;
      border: 1px solid var(--border-color);
      text-align: left;
    }
    .dynamic-table th { background: var(--bg-card); }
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
export class DynamicFormsDemoComponent implements OnInit {
  userForm!: FormGroup;
  
  // Dynamic Table Configuration
  tableColumns = [
    { header: 'Product', field: 'product' },
    { header: 'Price', field: 'price' },
    { header: 'Quantity', field: 'quantity' }
  ];
  
  tableData = [
    { product: 'Angular Book', price: 29.99, quantity: 1 },
    { product: 'RxJS Course', price: 49.99, quantity: 2 }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // TODO: Initialize form with FormArray
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      skills: this.fb.array(['Angular', 'TypeScript']) // Initial values
    });
  }

  // Getter for FormArray
  get skills(): FormArray {
    return this.userForm.get('skills') as FormArray;
  }

  addSkill(): void {
    // TODO: Add new FormControl to FormArray
    this.skills.push(this.fb.control(''));
  }

  removeSkill(index: number): void {
    // TODO: Remove FormControl at index
    this.skills.removeAt(index);
  }

  // Dynamic Table Methods
  addRow(): void {
    this.tableData.push({ product: '', price: 0, quantity: 0 });
  }

  removeRow(index: number): void {
    this.tableData.splice(index, 1);
  }

  onSubmit(): void {
    console.log('Form Value:', this.userForm.value);
  }
}

