# ARCHITECT Çıktısı

# E-Ticaret Projesi - Teknik Mimari Tasarım

## Mimari Genel Bakış

Bu proje **Monorepo** yapısında organize edilmiş, **microservice-ready** monolitik bir mimari kullanır. Backend Node.js/Express, Frontend React/TypeScript, veritabanı PostgreSQL + Redis kombinasyonuyla çalışır.

---

## 1. Proje Klasör Yapısı

```
ecommerce-platform/
├── 📁 apps/
│   ├── 📁 api/                          # Node.js Backend
│   │   ├── 📁 src/
│   │   │   ├── 📁 config/
│   │   │   │   ├── database.ts
│   │   │   │   ├── redis.ts
│   │   │   │   ├── logger.ts
│   │   │   │   └── env.ts
│   │   │   ├── 📁 modules/
│   │   │   │   ├── 📁 auth/
│   │   │   │   │   ├── auth.controller.ts
│   │   │   │   │   ├── auth.service.ts
│   │   │   │   │   ├── auth.routes.ts
│   │   │   │   │   ├── auth.middleware.ts
│   │   │   │   │   └── auth.types.ts
│   │   │   │   ├── 📁 users/
│   │   │   │   │   ├── user.controller.ts
│   │   │   │   │   ├── user.service.ts
│   │   │   │   │   ├── user.routes.ts
│   │   │   │   │   └── user.types.ts
│   │   │   │   ├── 📁 products/
│   │   │   │   │   ├── product.controller.ts
│   │   │   │   │   ├── product.service.ts
│   │   │   │   │   ├── product.routes.ts
│   │   │   │   │   └── product.types.ts
│   │   │   │   ├── 📁 categories/
│   │   │   │   │   ├── category.controller.ts
│   │   │   │   │   ├── category.service.ts
│   │   │   │   │   ├── category.routes.ts
│   │   │   │   │   └── category.types.ts
│   │   │   │   ├── 📁 cart/
│   │   │   │   │   ├── cart.controller.ts
│   │   │   │   │   ├── cart.service.ts
│   │   │   │   │   ├── cart.routes.ts
│   │   │   │   │   └── cart.types.ts
│   │   │   │   ├── 📁 orders/
│   │   │   │   │   ├── order.controller.ts
│   │   │   │   │   ├── order.service.ts
│   │   │   │   │   ├── order.routes.ts
│   │   │   │   │   └── order.types.ts
│   │   │   │   ├── 📁 payments/
│   │   │   │   │   ├── payment.controller.ts
│   │   │   │   │   ├── payment.service.ts
│   │   │   │   │   ├── payment.routes.ts
│   │   │   │   │   ├── iyzico.service.ts
│   │   │   │   │   └── payment.types.ts
│   │   │   │   ├── 📁 notifications/
│   │   │   │   │   ├── notification.service.ts
│   │   │   │   │   ├── email.service.ts
│   │   │   │   │   ├── queue.service.ts
│   │   │   │   │   └── templates/
│   │   │   │   │       ├── order-confirmation.html
│   │   │   │   │       └── payment-success.html
│   │   │   │   └── 📁 admin/
│   │   │   │       ├── admin.controller.ts
│   │   │   │       ├── admin.service.ts
│   │   │   │       └── admin.routes.ts
│   │   │   ├── 📁 shared/
│   │   │   │   ├── 📁 middlewares/
│   │   │   │   │   ├── error.middleware.ts
│   │   │   │   │   ├── validate.middleware.ts
│   │   │   │   │   ├── rateLimiter.middleware.ts
│   │   │   │   │   └── upload.middleware.ts
│   │   │   │   ├── 📁 utils/
│   │   │   │   │   ├── apiResponse.ts
│   │   │   │   │   ├── pagination.ts
│   │   │   │   │   └── crypto.ts
│   │   │   │   └── 📁 validators/
│   │   │   │       ├── auth.validator.ts
│   │   │   │       ├── product.validator.ts
│   │   │   │       └── order.validator.ts
│   │   │   ├── app.ts
│   │   │   └── server.ts
│   │   ├── 📁 prisma/
│   │   │   ├── schema.prisma
│   │   │   ├── 📁 migrations/
│   │   │   └── 📁 seed/
│   │   │       ├── index.ts
│   │   │       ├── users.seed.ts
│   │   │       ├── categories.seed.ts
│   │   │       └── products.seed.ts
│   │   ├── 📁 tests/
│   │   │   ├── 📁 unit/
│   │   │   ├── 📁 integration/
│   │   │   └── 📁 e2e/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── .env.example
│   │   └── jest.config.ts
│   │
│   └── 📁 web/                          # React Frontend
│       ├── 📁 src/
│       │   ├── 📁 assets/
│       │   │   ├── 📁 images/
│       │   │   └── 📁 icons/
│       │   ├── 📁 components/
│       │   │   ├── 📁 ui/               # Design System
│       │   │   │   ├── Button.tsx
│       │   │   │   ├── Input.tsx
│       │   │   │   ├── Card.tsx
│       │   │   │   ├── Badge.tsx
│       │   │   │   ├── Modal.tsx
│       │   │   │   ├── Spinner.tsx
│       │   │   │   ├── Toast.tsx
│       │   │   │   ├── Pagination.tsx
│       │   │   │   └── index.ts
│       │   │   ├── 📁 layout/
│       │   │   │   ├── Header.tsx
│       │   │   │   ├── Footer.tsx
│       │   │   │   ├── Sidebar.tsx
│       │   │   │   ├── AdminLayout.tsx
│       │   │   │   └── MainLayout.tsx
│       │   │   ├── 📁 product/
│       │   │   │   ├── ProductCard.tsx
│       │   │   │   ├── ProductGrid.tsx
│       │   │   │   ├── ProductFilters.tsx
│       │   │   │   ├── ProductSearch.tsx
│       │   │   │   └── ProductImageGallery.tsx
│       │   │   ├── 📁 cart/
│       │   │   │   ├── CartItem.tsx
│       │   │   │   ├── CartSummary.tsx
│       │   │   │   └── MiniCart.tsx
│       │   │   ├── 📁 checkout/
│       │   │   │   ├── AddressStep.tsx
│       │   │   │   ├── PaymentStep.tsx
│       │   │   │   └── ConfirmStep.tsx
│       │   │   └── 📁 admin/
│       │   │       ├── DataTable.tsx
│       │   │       ├── StatsCard.tsx
│       │   │       └── Charts.tsx
│       │   ├── 📁 pages/
│       │   │   ├── 📁 auth/
│       │   │   │   ├── LoginPage.tsx
│       │   │   │   └── RegisterPage.tsx
│       │   │   ├── 📁 shop/
│       │   │   │   ├── HomePage.tsx
│       │   │   │   ├── CatalogPage.tsx
│       │   │   │   ├── ProductDetailPage.tsx
│       │   │   │   └── CategoryPage.tsx
│       │   │   ├── 📁 cart/
│       │   │   │   └── CartPage.tsx
│       │   │   ├── 📁 checkout/
│       │   │   │   ├── CheckoutPage.tsx
│       │   │   │   └── OrderSuccessPage.tsx
│       │   │   ├── 📁 account/
│       │   │   │   ├── ProfilePage.tsx
│       │   │   │   ├── OrdersPage.tsx
│       │   │   │   └── OrderDetailPage.tsx
│       │   │   └── 📁 admin/
│       │   │       ├── DashboardPage.tsx
│       │   │       ├── ProductsPage.tsx
│       │   │       ├── OrdersPage.tsx
│       │   │       ├── UsersPage.tsx
│       │   │       └── AnalyticsPage.tsx
│       │   ├── 📁 store/                # Zustand Stores
│       │   │   ├── authStore.ts
│       │   │   ├── cartStore.ts
│       │   │   └── uiStore.ts
│       │   ├── 📁 hooks/
│       │   │   ├── useAuth.ts
│       │   │   ├── useCart.ts
│       │   │   ├── useProducts.ts
│       │   │   └── useOrders.ts
│       │   ├── 📁 services/             # API Clients
│       │   │   ├── api.client.ts
│       │   │   ├── auth.service.ts
│       │   │   ├── product.service.ts
│       │   │   ├── cart.service.ts
│       │   │   ├── order.service.ts
│       │   │   └── payment.service.ts
│       │   ├── 📁 types/
│       │   │   ├── api.types.ts
│       │   │   ├── product.types.ts
│       │   │   ├── cart.types.ts
│       │   │   ├── order.types.ts
│       │   │   └── user.types.ts
│       │   ├── 📁 utils/
│       │   │   ├── formatters.ts
│       │   │   ├── validators.ts
│       │   │   └── constants.ts
│       │   ├── 📁 router/
│       │   │   ├── index.tsx
│       │   │   ├── ProtectedRoute.tsx
│       │   │   └── AdminRoute.tsx
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── package.json
│       ├── tsconfig.json
│       ├── vite.config.ts
│       ├── tailwind.config.ts
│       └── .env.example
│
├── 📁 packages/                         # Shared Packages
│   └── 📁 shared-types/
│       ├── src/
│       │   └── index.ts
│       └── package.json
│
├── 📁 infrastructure/
│   ├── 📁 docker/
│   │   ├── api.Dockerfile
│   │   └── web.Dockerfile
│   ├── 📁 nginx/
│   │   └── nginx.conf
│   └── 📁 scripts/
│       ├── db-backup.sh
│       └── deploy.sh
│
├── docker-compose.yml
├── docker-compose.prod.yml
├── .env.example
├── .gitignore
├── turbo.json                           # Turborepo config
└── package.json                         # Root workspace
```

---

## 2. Package.json Dosyaları

### Root Workspace (package.json)

```json
{
  "name": "ecommerce-platform",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "db:migrate": "cd apps/api && npx prisma migrate dev",
    "db:seed": "cd apps/api && npx prisma db seed",
    "db:studio": "cd apps/api && npx prisma studio",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down",
    "docker:logs": "docker-compose logs -f"
  },
  "devDependencies": {
    "turbo": "^1.13.0",
    "prettier": "^3.2.0",
    "eslint": "^8.57.0"
  },
  "engines": {
    "node": ">=20.0.0",
    "npm": ">=10.0.0"
  }
}
```

### Backend API (apps/api/package.json)

```json
{
  "name": "@ecommerce/api",
  "version": "1.0.0",
  "description": "E-Commerce Platform Backend API",
  "main": "dist/server.js",
  "scripts": {
    "dev": "nodemon --exec ts-node src/server.ts",
    "build": "tsc --project tsconfig.json",
    "start": "node dist/server.js",
    "test": "jest --passWithNoTests",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src --ext .ts",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:seed": "ts-node prisma/seed/index.ts",
    "prisma:studio": "prisma studio"
  },
  "dependencies": {
    "@prisma/client": "^5.10.0",
    "express": "^4.18.3",
    "express-validator": "^7.0.1",
    "express-