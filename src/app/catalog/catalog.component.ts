import { Component, OnInit } from '@angular/core';
import { MockProductsService } from '../services/mock-products.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: MockProductsService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }
}
