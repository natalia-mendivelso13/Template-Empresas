# Zapato Measure Tool

Aplicación Angular para que usuarios inicien sesión, exploren modelos de referencia y accedan a una app externa para medir su talla de zapato.

## Estructura

- `src/app/auth` - pantalla de login/registro
- `src/app/dashboard` - bienvenida y explicación del flujo
- `src/app/catalog` - catálogo visual de modelos (sin ventas, sin carrito)
- `src/app/product-detail` - detalle de modelo y redirección a la app de medición
- `src/app/services/mock-products.service.ts` - datos mock de los 6 modelos
- `src/app/services/auth.service.ts` - servicio de autenticación simple

## Ejecutar la aplicación

1. Instala dependencias:

```bash
npm install
```

2. Inicia el servidor de desarrollo:

```bash
npm run start
```

3. Abre `http://localhost:4200` en tu navegador.
