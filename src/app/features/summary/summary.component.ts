import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../../core/services/expense.service';
import { Expense } from '../../core/models/expense.model';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html'
})
export class SummaryComponent implements OnInit {
  total = 0;

  constructor(private svc: ExpenseService) {}

  ngOnInit() {
    this.svc.getAll().subscribe(list => {
      this.total = list.reduce((sum, e) => sum + e.amount, 0);
    });
  }
}
