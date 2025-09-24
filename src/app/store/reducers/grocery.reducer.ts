import { createReducer, on } from '@ngrx/store';

import { GroceryModel } from '../../models/grocery.model';
import { groceryActionGroup } from '../actions/grocery.action';

const initialState: GroceryModel[] = [
  /* { id: 1, name: 'Milk', type: 'fruit' },
  { id: 2, name: 'Banana', type: 'fruit' },
  { id: 3, name: 'lays chips', type: 'snacks' },
  { id: 4, name: 'doritos', type: 'snacks' }, */
];

export const groceryReducer = createReducer(
  initialState,
  on(groceryActionGroup.groceryLoadingSuccess, (state, action) => {
    return action.payload;
  }),
  on(groceryActionGroup.groceryLoadingFailure, (state, action) => {
    return [];
  }),
);
