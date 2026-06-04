import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Angular dev server (http://localhost:4200) を許可
  app.enableCors({ origin: true });

  // 全エンドポイントで DTO バリデーションを有効化
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`WBS API listening on http://localhost:${port}`);
}
bootstrap();
