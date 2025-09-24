import { Component, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';

import { Bucket } from './bucket/bucket';
import { Grocery } from './grocery/grocery';
import { groceryActionGroup } from './store/actions/grocery.action';

@Component({
  selector: 'app-root',
  imports: [Bucket, Grocery],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('Bucket RX');
  private store = inject(Store);

  ngOnInit(): void {
    this.store.dispatch(groceryActionGroup.groceryLoading());
  }
}
