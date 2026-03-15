import app from './app';
import { logger } from './config/logger';
import { config } from './config/env';
import { connectDatabase } from './config/database';
import { connectRedis } from './config/redis';

const PORT = config.PORT || 5000;

async function startServer() {
  try {
    // Veritabanı bağlantısı
    await connectDatabase();
    logger.info('✅ PostgreSQL veritabanına bağlanıldı');

    // Redis bağlantısı
    await connectRedis();
    logger.info('✅ Redis önbellek sistemine bağlanıldı');

    // Express sunucusunu başlat
    app.listen(PORT, () => {
      logger.info(`🚀 Server ${PORT} portunda çalışıyor`);
      logger.info(`📝 API Dökümanı: http://localhost:${PORT}/api-docs`);
      logger.info(`🏥 Health Check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    logger.error('❌ Sunucu başlatılamadı:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM sinyali alındı. Sunucu kapatılıyor...');
  process.exit(0);
});

process.on('SIGINT', async () => {
  logger.info('SIGINT sinyali alındı. Sunucu kapatılıyor...');
  process.exit(0);
});

// Yakalanmayan hataları logla
process.on('unhandledRejection', (reason: any) => {
  logger.error('Unhandled Rejection:', reason);
});

process.on('uncaughtException', (error: Error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

startServer();

```typescript