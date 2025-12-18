import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<{ data: Product[] }>(this.apiUrl).pipe(map(res => res.data));
  }
  createProduct(payload: any) {
  return this.http.post(this.apiUrl, payload);
  }
}
