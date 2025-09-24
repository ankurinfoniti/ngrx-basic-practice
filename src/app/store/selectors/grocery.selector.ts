import { createFeatureSelector, createSelector } from '@ngrx/store';

import { GroceryModel } from '../../models/grocery.model';

//export const grocerySelector = (state: { groceries: GroceryModel[] }) => state.groceries;

export const grocerySelector = createFeatureSelector<GroceryModel[]>('groceries');

export const grocerySelectorByType = (type: string) =>
  createSelector(grocerySelector, (state: GroceryModel[]) => {
    return state.filter((item) => item.type === type);
  });
