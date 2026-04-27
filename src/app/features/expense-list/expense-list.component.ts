import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../../core/services/expense.service';
import { Expense } from '../../core/models/expense.model';
import { NgFor, NgForOf } from '@angular/common';

@Component({
  selector: 'app-expense-list',
  templateUrl: './expense-list.component.html',
  standalone: true,
  imports: [NgFor]
})
export class ExpenseListComponent implements OnInit {
  expenses: Expense[] = [];

  constructor(private svc: ExpenseService) {}

  ngOnInit() {
    this.loadExpenses();
    console.log(this.expenses);
  }

  loadExpenses() {
    this.svc.getAll().subscribe(data => this.expenses = data);
  }

  deleteExpense(id: number) {
    this.svc.delete(id).subscribe(() => this.loadExpenses());
  }
}
