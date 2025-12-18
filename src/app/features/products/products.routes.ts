import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductCreateComponent } from './product-form/product-create.component';

export const productsRoutes: Routes = [
  {
    path: '',
    component: ProductListComponent
  },
  { path: 'create',
    component: ProductCreateComponent
  },

];
