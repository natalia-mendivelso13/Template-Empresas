import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class MockProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Running Pro X',
      category: 'Running',
      description: 'Parte superior en malla de ingeniería multicapa con recubrimiento de TPU soldado sin costuras. Entresuela de espuma de poliuretano expandido con unidad de aire visible en el talón. Suela exterior de goma carbon rubber en talón y blown rubber en antepié.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80',
      features: ['Malla TPU multicapa', 'Unidad de aire visible', 'Carbon rubber', 'Sin costuras internas']
    },
    {
      id: 2,
      name: 'Urban Flex',
      category: 'Lifestyle',
      description: 'Construido con panels de ante dividido y lona de algodón canvas de doble capa. Forro interior de tela de algodón suave. Construcción vulcanizada: suela de goma natural adherida mediante calor y presión, con patrón Waffle moldeado en la base.',
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&q=80',
      features: ['Ante dividido', 'Canvas doble capa', 'Forro algodón', 'Suela vulcanizada']
    },
    {
      id: 3,
      name: 'Trail Guide',
      category: 'Outdoor',
      description: 'Upper en Engineered Mesh de monofilamento con overlays de TPU termosellado para estructura sin peso adicional. Entresuela de Helion™ Superfoam, compuesto de espuma de base bio derivado de aceites de ricino. Suela de caucho natural reciclado con pods de agarre.',
      image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=700&q=80',
      features: ['Mesh monofilamento', 'Helion™ Superfoam', 'TPU termosellado', 'Caucho reciclado']
    },
    {
      id: 4,
      name: 'Studio Motion',
      category: 'Training',
      description: 'Upper en malla de ingeniería Hypoknit con refuerzos estratégicos de material sintético fusionado. Entresuela de bloque único moldeado en espuma Fresh Foam X, compuesta de nitrógeno inyectado en pellets de EVA. Suela exterior de goma NDurance de alta durabilidad.',
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=700&q=80',
      features: ['Malla Hypoknit', 'Espuma Fresh Foam X', 'EVA con nitrógeno', 'Goma NDurance']
    },
    {
      id: 5,
      name: 'Flow Comfort',
      category: 'Everyday',
      description: 'Upper tejido en PRIMEKNIT+ 100% reciclado, una sola pieza de textil elástico sin costuras. Entresuela de cápsula Boost: miles de pellets de PEBA (poliéter bloque amida) prensados por calor. Suela exterior de goma Continental™ con patrón de corte direccional.',
      image: 'https://images.unsplash.com/photo-1556048219-bb6978360b84?w=700&q=80',
      features: ['PRIMEKNIT+ reciclado', 'Pellets PEBA Boost', 'Goma Continental™', 'Sin costuras']
    },
    {
      id: 6,
      name: 'Edge Runner',
      category: 'Performance',
      description: 'Fabricado en canvas de algodón de alto gramaje (12 oz), más grueso y resistente que el canvas estándar. Forro interior que combina tela de algodón con acolchado de espuma OrthoLite®. Punta y parche del tobillo de goma vulcanizada. Suela de goma natural con textura diamante.',
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700&q=80',
      features: ['Canvas algodón 12 oz', 'Plantilla OrthoLite®', 'Punta goma vulcanizada', 'Suela textura diamante']
    }
  ];

  getProducts(): Product[] { return this.products; }

  getProduct(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
