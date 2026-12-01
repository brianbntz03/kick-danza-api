import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar parsing de JSON globalmente
  app.enableCors({
    origin: [
      'https://kick-front-pag.netlify.app/',
      'http://localhost:3000',
      'http://localhost:5173',
      'http://localhost:3002',
      'http://localhost:3004',
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('Kickboxing - Danza API')
    .setDescription(
      ' api de nombre de clases, tipos de actividades, profesores, alumnos y asistencia ',
    )
    .setVersion('1.0')
    .addTag('alumnos')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3004);
}
bootstrap();
