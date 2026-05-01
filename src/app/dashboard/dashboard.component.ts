import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { MockProductsService } from '../services/mock-products.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  userName = '';
  featured: Product[] = [];

  steps = [
    { icon: '◎', title: 'Explora los modelos', desc: 'Revisa los modelos de referencia disponibles en el catálogo.' },
    { icon: '⊙', title: 'Selecciona uno', desc: 'Elige el modelo que quieres usar como referencia para tu medición.' },
    { icon: '→', title: 'Mide tu talla', desc: 'Usa la herramienta externa para obtener tu talla exacta de forma rápida.' }
  ];

  constructor(
    private auth: AuthService,
    private products: MockProductsService,
    private router: Router
  ) {}

  ngOnInit() {
    const user = this.auth.currentUser.value;
    this.userName = user ? user.name : '';
    this.featured = this.products.getProducts().slice(0, 3);
  }

  goCatalog() { this.router.navigate(['/catalog']); }
}
