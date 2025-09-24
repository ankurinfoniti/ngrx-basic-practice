import { createAction, props } from '@ngrx/store';

import { BucketModel } from '../../models/bucket.model';

export const addBucket = createAction('[Bucket] Add Bucket', props<BucketModel>());
export const removeBucket = createAction('[Bucket] Remove Bucket', props<BucketModel>());
