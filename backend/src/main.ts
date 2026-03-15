import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

 
  // must allow browser requests to the API (:3000).
  app.enableCors({
    origin: ['http://localhost:3001'],
    credentials: true,
  });

  
  // This prevents invalid payloads from reaching your service/domain logic.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  
  // Requirement: "access and test the api via swagger http://localhost:3000/api"
  const config = new DocumentBuilder()
    .setTitle('Organization Structure API')
    .setDescription('Employee positions hierarchy API')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
