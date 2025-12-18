import { Component } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'product-list',
  templateUrl: './product-list.html',
  standalone: true,
  imports: [RouterLink],
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (res) => {
        this.products = res;
      },
      error: () => {}
    });
  }
}

