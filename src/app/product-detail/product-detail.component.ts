import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MockProductsService } from '../services/mock-products.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  readonly MEASURE_URL = 'https://github.com/mi-repo/measurement-app';

  constructor(
    private route: ActivatedRoute,
    private products: MockProductsService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.getProduct(id);
    this.route.queryParams.subscribe(params => {
      if (params['size']) {
        this.selectedSize = Number(params['size']);
      }
    });
    if (!this.product) this.router.navigate(['/catalog']);
  }
  selectedSize: number | null = null;

  selectSize(size: number) {
    this.selectedSize = size;
  }
  goBack() { this.router.navigate(['/catalog']); }
  goToMeasurement() {
    window.open('https://localhost:4201', '_blank');
  }
  measure() { window.open(this.MEASURE_URL, '_blank', 'noopener'); }
  sizeRecommended = history.state.size;
}
