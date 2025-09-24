import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';

import { BucketModel } from '../models/bucket.model';
import { bucketSelector } from '../store/selectors/bucket.selector';

@Component({
  selector: 'app-bucket',
  imports: [AsyncPipe],
  templateUrl: './bucket.html',
  styleUrl: './bucket.css',
})
export class Bucket {
  store = inject(Store);

  myBucket$: Observable<BucketModel[]> = this.store.select(bucketSelector);
}
