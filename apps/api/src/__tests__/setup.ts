import { prisma } from '../config/database';
import { getRedisClient } from '../config/redis';

// Test öncesi setup
beforeAll(async () => {
  // Test veritabanını temizle
  await cleanDatabase();
});

// Her test sonrası cleanup
afterEach(async () => {
  await cleanDatabase();
});

// Tüm testler sonrası bağlantıları kapat
afterAll(async () => {
  await prisma.$disconnect();
  const redis = getRedisClient();
  if (redis) {
    await redis.quit();
  }
});

// Veritabanını temizleme helper
async function cleanDatabase() {
  const tables = [
    'order_items',
    'orders',
    'payments',
    'cart_items',
    'carts',
    'reviews',
    'wishlist',
    'addresses',
    'products',
    'categories',
    'users'
  ];

  for (const table of tables) {
    await prisma.$executeRawUnsafe(`TRUNCATE TABLE "${table}" CASCADE;`);
  }
}

// Test helper fonksiyonları
export const testHelpers = {
  createTestUser: async (overrides = {}) => {
    return await prisma.user.create({
      data: {
        email: 'test@example.com',
        password: '$2b$10$hashedpassword',
        firstName: 'Test',
        lastName: 'User',
        role: 'USER',
        ...overrides
      }
    });
  },

  createTestAdmin: async (overrides = {}) => {
    return await prisma.user.create({
      data: {
        email: 'admin@example.com',
        password: '$2b$10$hashedpassword',
        firstName: 'Admin',
        lastName: 'User',
        role: 'ADMIN',
        ...overrides
      }
    });
  },

  createTestProduct: async (overrides = {}) => {
    const category = await prisma.category.create({
      data: { name: 'Test Category', slug: 'test-category' }
    });

    return await prisma.product.create({
      data: {
        name: 'Test Product',
        slug: 'test-product',
        description: 'Test description',
        price: 99.99,
        stock: 10,
        categoryId: category.id,
        isActive: true,
        ...overrides
      }
    });
  }
};

## 1. Auth Module Tests

```typescript