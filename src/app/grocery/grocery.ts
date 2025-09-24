import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';

import { GroceryModel } from '../models/grocery.model';
import { grocerySelector, grocerySelectorByType } from '../store/selectors/grocery.selector';
import { addBucket, removeBucket } from '../store/actions/bucket.action';

@Component({
  selector: 'app-grocery',
  imports: [AsyncPipe],
  templateUrl: './grocery.html',
  styleUrl: './grocery.css',
})
export class Grocery {
  store = inject(Store);

  groceries$: Observable<GroceryModel[]> = this.store.select(grocerySelector);

  onTypeChange(event: Event) {
    const type = (event.target as HTMLSelectElement).value;

    if (type) {
      this.groceries$ = this.store.select(grocerySelectorByType(type));
    } else {
      this.groceries$ = this.store.select(grocerySelector);
    }
  }

  increment(item: GroceryModel) {
    const payload = {
      id: item.id,
      name: item.name,
      quantity: 1,
    };

    // dispatch an action to add data in bucket
    this.store.dispatch(addBucket(payload));
  }

  decrement(item: GroceryModel) {
    const payload = {
      id: item.id,
      name: item.name,
      quantity: 1,
    };

    // dispatch an action to remove data in bucket
    this.store.dispatch(removeBucket(payload));
  }
}
