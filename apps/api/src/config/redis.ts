import { createClient } from 'redis';
import { logger } from './logger';
import { config } from './env';

export type RedisClient = ReturnType<typeof createClient>;

let redisClient: RedisClient;

export async function connectRedis(): Promise<RedisClient> {
  if (redisClient) {
    return redisClient;
  }

  redisClient = createClient({
    url: config.REDIS_URL
  });

  redisClient.on('error', (err) => {
    logger.error('Redis Client Error:', err);
  });

  redisClient.on('connect', () => {
    logger.info('✅ Redis bağlantısı kuruldu');
  });

  await redisClient.connect();

  return redisClient;
}

export function getRedisClient(): RedisClient {
  if (!redisClient) {
    throw new Error('Redis client henüz başlatılmadı');
  }
  return redisClient;
}

export async function disconnectRedis() {
  if (redisClient) {
    await redisClient.quit();
    logger.info('Redis bağlantısı kapatıldı');
  }
}

## 2. Prisma Schema

```prisma