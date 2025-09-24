import { createFeatureSelector } from '@ngrx/store';

import { BucketModel } from '../../models/bucket.model';

export const bucketSelector = createFeatureSelector<BucketModel[]>('buckets');
