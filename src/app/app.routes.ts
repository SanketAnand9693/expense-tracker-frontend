import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddExpenseComponent } from './features/add-expense/add-expense.component';
import { ExpenseListComponent } from './features/expense-list/expense-list.component';
import { SummaryComponent } from './features/summary/summary.component';

export const routes: Routes = [
  { path: '', redirectTo: 'summary', pathMatch: 'full' },
  { path: 'summary', component: SummaryComponent },
  { path: 'list', component: ExpenseListComponent },
  { path: 'add', component: AddExpenseComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
