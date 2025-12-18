import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'product-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-create.html',
})
export class ProductCreateComponent {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);

  loading = false;

  form = this.fb.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    description: [''],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.productService.createProduct(this.form.value).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/products']); // ✅ redirect ke list
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }
}
