import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { sdk } from './otel';

async function bootstrap() {
  await sdk.start().catch((err) => console.error('OTel start error', err));

  const app = await NestFactory.create(AppModule, { logger: ['log', 'error', 'warn'] });
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`HTTP server listening on http://localhost:${port}`);

  process.on('SIGTERM', async () => {
    await sdk.shutdown().catch((err) => console.error('OTel shutdown error', err));
    process.exit(0);
  });
}
bootstrap();
