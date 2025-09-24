import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { GroceryModel } from '../../models/grocery.model';

export const groceryActionGroup = createActionGroup({
  source: 'Grocery',
  events: {
    'Grocery loading': emptyProps(),
    'Grocery loading success': props<{ payload: GroceryModel[] }>(),
    'Grocery loading failure': emptyProps(),
  },
});
