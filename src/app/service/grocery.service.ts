import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { GroceryModel } from '../models/grocery.model';

@Injectable({
  providedIn: 'root',
})
export class GroceryService {
  http = inject(HttpClient);

  fetchAllGroceries() {
    return this.http.get<GroceryModel[]>('http://localhost:3000/groceries');
  }
}
