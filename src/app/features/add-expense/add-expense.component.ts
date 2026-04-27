import { Component } from '@angular/core';
import { FormBuilder, FormsModule, Validators,ReactiveFormsModule } from '@angular/forms';
import { ExpenseService } from '../../core/services/expense.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-expense',
  templateUrl: './add-expense.component.html',
  standalone: true,
  imports:[ CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule]
})
export class AddExpenseComponent {
  categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Other'];

  form = this.fb.group({
    category: ['', Validators.required],
    amount: [0, Validators.required],
    date: [new Date(), Validators.required],
    description: ['']
  });

  constructor(private fb: FormBuilder, private svc: ExpenseService) {}

  submit() {
    if (this.form.valid) {
      const v = this.form.value;
      const expense = {
        category: v.category!,
        amount: v.amount!,
        date: (v.date as Date).toISOString().split('T')[0],
        description: v.description || ''
      };
      this.svc.add(expense).subscribe(() => this.form.reset());
    }
  }
}
