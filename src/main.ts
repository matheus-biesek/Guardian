import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from 'dotenv';

async function bootstrap() {

  const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env';
  config({ path: envFile });

  console.log(`🚀 Iniciando a aplicação em modo: ${process.env.NODE_ENV ?? 'development'}`);
  console.log(`📦 Porta: ${process.env.PORT ?? 3000}`);

  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
