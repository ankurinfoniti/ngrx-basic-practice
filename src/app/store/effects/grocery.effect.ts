import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError } from 'rxjs/operators';

import { GroceryService } from '../../service/grocery.service';
import { groceryActionGroup } from '../actions/grocery.action';
import { GroceryModel } from '../../models/grocery.model';

@Injectable()
export class GroceriesEffects {
  private actions$ = inject(Actions);
  private groceryService = inject(GroceryService);

  loadGroceries$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(groceryActionGroup.groceryLoading),
      exhaustMap(() =>
        this.groceryService.fetchAllGroceries().pipe(
          map((groceries: GroceryModel[]) =>
            groceryActionGroup.groceryLoadingSuccess({ payload: groceries }),
          ),
          catchError(() => of(groceryActionGroup.groceryLoadingFailure())),
        ),
      ),
    );
  });
}
