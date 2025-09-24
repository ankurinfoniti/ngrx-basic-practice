import { createReducer, on } from '@ngrx/store';

import { BucketModel } from '../../models/bucket.model';
import { addBucket, removeBucket } from '../actions/bucket.action';

const initialState: BucketModel[] = [];

export const bucketReducer = createReducer(
  initialState,
  on(addBucket, (state, action) => {
    if (state.length === 0) {
      return [...state, action];
    }

    const id = state.findIndex((item) => item.id === action.id);

    if (id !== -1) {
      return state.map((item) => {
        if (item.id === action.id) {
          return { ...item, quantity: item.quantity + 1 };
        }

        return item;
      });
    } else {
      return [...state, { ...action }];
    }
  }),
  on(removeBucket, (state, action) => {
    return state
      .map((item) => (item.id === action.id ? { ...item, quantity: item.quantity - 1 } : item))
      .filter((item) => item.quantity > 0);
  }),
);
