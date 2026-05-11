 API REST - Gestión de Cotizaciones Supermicro

API REST desarrollada en **Node.js + TypeScript** para gestionar productos y cotizaciones de servidores Supermicro. Almacenamiento en memoria RAM (sin base de datos).

**Integrantes:** Juan David Mape Romero · Cristian Valencia · Santiago Betancourt  
**Materia:**Tecnologia en Construcción de Software — UAN



 Requisitos previos

- Node.js v18 o superior → [nodejs.org](https://nodejs.org)
- npm (viene incluido con Node.js)



Cómo correr el proyecto

1. Clonar o descargar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd supermicro-api
```

2. Instalar dependencias

```bash
npm install
```

3. Iniciar el servidor en modo desarrollo

```bash
npm run dev
```

Verás en consola:
```
✅  Servidor corriendo en http://localhost:3000
📦  Productos: http://localhost:3000/api/v1/products
📋  Cotizaciones: http://localhost:3000/api/v1/quotes
```

> **Nota:** Los datos se reinician cada vez que el servidor se reinicia (almacenamiento en RAM).



Scripts npm disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor con hot-reload (para desarrollo) |
| `npm run build` | Compila TypeScript a JavaScript en `/dist` |
| `npm start` | Ejecuta la versión compilada |



Endpoints implementados

 Productos (`/api/v1/products`)

| Método | Ruta | Descripción | Implementado |
|--------|------|-------------|:---:|
| GET | `/api/v1/products` | Listar todos los productos | ✅ |
| GET | `/api/v1/products/:id` | Obtener producto por ID | ✅ |
| POST | `/api/v1/products` | Crear nuevo producto | ✅ |
| DELETE | `/api/v1/products/:id` | Eliminar producto | ✅ |

Cotizaciones (`/api/v1/quotes`)

| Método | Ruta | Descripción | Implementado |
|--------|------|-------------|:---:|
| GET | `/api/v1/quotes` | Listar todas las cotizaciones | ✅ |
| GET | `/api/v1/quotes/:id` | Obtener cotización por ID | ✅ |
| POST | `/api/v1/quotes` | Crear nueva cotización | ✅ |
| PATCH | `/api/v1/quotes/:id/status` | Cambiar estado de cotización | ✅ |
| DELETE | `/api/v1/quotes/:id` | Eliminar cotización | ✅ |

> Todos los endpoints están implementados y funcionan con datos en memoria.



Ejemplos curl

Listar todos los productos
```bash
curl http://localhost:3000/api/v1/products
```

Crear un producto
```bash
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "SuperServer 4U",
    "model": "SYS-4029GP-TRT",
    "category": "rack",
    "priceUSD": 12000,
    "specs": {
      "cpu": "Intel Xeon Platinum 8260",
      "ram": "256GB DDR4 ECC",
      "storage": "8x 1.92TB NVMe SSD"
    },
    "stock": 3
  }'
```

Crear una cotización
```bash
curl -X POST http://localhost:3000/api/v1/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "clientName": "Carlos Pérez",
    "clientEmail": "carlos@empresa.com",
    "clientCompany": "TechColombia S.A.S",
    "items": [
      { "productId": "prod-001", "quantity": 2 },
      { "productId": "prod-002", "quantity": 1 }
    ]
  }'
```

Cambiar estado de una cotización
```bash
curl -X PATCH http://localhost:3000/api/v1/quotes/{ID_COTIZACION}/status \
  -H "Content-Type: application/json" \
  -d '{ "status": "approved" }'
```



Dependencias

| Paquete | Versión | Uso |
|---------|---------|-----|
| express | ^4.18.2 | Framework HTTP |
| uuid | ^9.0.0 | Generación de IDs únicos |
| typescript | ^5.3.3 | Lenguaje tipado |
| ts-node-dev | ^2.0.0 | Hot-reload en desarrollo |
| @types/express | ^4.17.21 | Tipos para Express |
| @types/node | ^20.11.5 | Tipos para Node.js |
| @types/uuid | ^9.0.7 | Tipos para uuid |
