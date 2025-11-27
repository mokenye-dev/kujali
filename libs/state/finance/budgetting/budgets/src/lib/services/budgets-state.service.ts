import { Injectable,inject,signal } from '@angular/core';

import { Injectable, signal, Signal, WritableSignal } from '@angular/core';

import { Observable, map, of, switchMap } from 'rxjs';

import { DataService } from '@ngfi/angular';

import { Budget, BudgetLine, BudgetLinesAllocation } from '@app/model/finance/planning/budgets';
import { TransactionPlan } from '@app/model/finance/planning/budget-items';

import { ActiveOrgStore } from '@app/state/organisation';

import { BudgetsStore } from '../stores/budgets.store';
import { BudgetLinesStore } from '../stores/budget-lines.store';
import { BudgetLinesAllocsStore } from '../stores/budget-lines-allocs.store';

@Injectable({
  providedIn: 'root'
})
export class BudgetsStateService {
private _dataService = inject(DataService);
  private _activeOrg$$ = inject(ActiveOrgStore);
  private _budgets$$ = inject(BudgetsStore);
  private _budgetLinesStore$$ = inject(BudgetLinesStore);
  private _budgetLinesAllocsStore$$ = inject(BudgetLinesAllocsStore);


readonly budgets =  signal<Budget | null>(null);
readonly overView =  signal<any | null>(null);
readonly budgetLines =  signal<any | []>([]);
readonly budgetLineAllocs =  signal<any | []>([]);
 
  readonly allBudgets =  signal<any | []>([]);
readonly selectedLineId = signal<string | null>(null);

readonly selectedBudgetLine = computed(() => {
    const id = this.selectedLineId(); 
    const allLines = this.budgetLines(); 

    if (!id || allLines.length === 0) {
      return null;
    }
    return allLines.find((budgetLine) => budgetLine.id === id) || null;
  });
  readonly plansBudgetId = signal<string | null>(null);


  private plansObservable$ = computed(() => { // ⬅️ Renamed to make intent clearer
    const budgetId = this.plansBudgetId();

    if (!budgetId) {
        // Return an Observable of an empty array when no ID is set
        return of([]); 
    }
    
    // Returns the Observable stream
    return this._activeOrg$$.get().pipe(
        switchMap((activeOrg) => this.getPlans$$(activeOrg.id!, budgetId))
    );
});
  
  /** Public read-only Signal for the transaction plans, derived from the computed Observable source. */
 readonly budgetPlans = toSignal(this.plansObservable$, { initialValue: [] });






  getPlans$$(orgId: string, budgetId: string): Observable<TransactionPlan[]> {
    const plansRepo = this._dataService.getRepo<TransactionPlan>(`orgs/${orgId}/budgets/${budgetId}/plans`);
    return plansRepo.getDocuments();
  }
}


function computed(arg0: () => any) {
  throw new Error('Function not implemented.');
}

