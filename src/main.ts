import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {

  const port = process.env.PORT || 3300;
  const host = process.env.HOST || 'localhost';

  const app = await NestFactory.create(AppModule);
  await app.listen(port, host);
  console.log(`\n🚀 Server running on on: http://${host}:${port}`);
}
bootstrap();
