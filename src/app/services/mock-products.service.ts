import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class MockProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Running Pro X',
      category: 'Running',
      description: 'Parte superior en malla de ingeniería multicapa...',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80',
      features: ['Malla TPU multicapa', 'Unidad de aire visible', 'Carbon rubber', 'Sin costuras internas'],
      sizes: [38, 39, 40, 41, 42, 43]
    },
    {
      id: 2,
      name: 'Urban Flex',
      category: 'Lifestyle',
      description: 'Construido con panels de ante dividido...',
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80',
      features: ['Ante dividido', 'Canvas doble capa', 'Forro algodón', 'Suela vulcanizada'],
      sizes: [37, 38, 39, 40, 41, 42]
    },
    {
      id: 3,
      name: 'Trail Guide',
      category: 'Outdoor',
      description: 'Upper en Engineered Mesh...',
      image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=700&q=80',
      features: ['Mesh monofilamento', 'Helion™ Superfoam', 'TPU termosellado', 'Caucho reciclado'],
      sizes: [39, 40, 41, 42, 43, 44]
    },
    {
      id: 4,
      name: 'Studio Motion',
      category: 'Training',
      description: 'Upper en malla de ingeniería Hypoknit...',
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=700&q=80',
      features: ['Malla Hypoknit', 'Espuma Fresh Foam X', 'EVA con nitrógeno', 'Goma NDurance'],
      sizes: [36, 37, 38, 39, 40, 41]
    },
    {
      id: 5,
      name: 'Flow Comfort',
      category: 'Everyday',
      description: 'Upper tejido en PRIMEKNIT+...',
      image: 'https://images.unsplash.com/photo-1556048219-bb6978360b84?w=700&q=80',
      features: ['PRIMEKNIT+ reciclado', 'Pellets PEBA Boost', 'Goma Continental™', 'Sin costuras'],
      sizes: [38, 39, 40, 41, 42]
    },
    {
      id: 6,
      name: 'Edge Runner',
      category: 'Performance',
      description: 'Fabricado en canvas de algodón...',
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700&q=80',
      features: ['Canvas algodón 12 oz', 'Plantilla OrthoLite®', 'Punta goma vulcanizada', 'Suela textura diamante'],
      sizes: [40, 41, 42, 43, 44]
    }
  ];

  getProducts(): Product[] { return this.products; }

  getProduct(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}