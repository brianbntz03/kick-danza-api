import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlumnosModule } from './alumnos/alumnos.module';
import { UsersModule } from './users/users.module';
import { AppController } from './app.controller';
import { ActividadesModule } from './actividades/actividades.module';
import { ProfesoresModule } from './profesores/profesores.module';
import { NombreClaseModule } from './nombre-clase/nombre-clase.module';
import { PagosModule } from './pagos/pagos.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: Number(process.env.DATABASE_PORT) || 5434,
      username: process.env.DATABASE_USER || 'fast',
      password: process.env.DATABASE_PASSWORD || 'fast123',
      database: process.env.DATABASE_NAME || 'mydb',
      autoLoadEntities: true,
      synchronize: true,
      logging: true,
    }),
    AlumnosModule,
    ActividadesModule,
    ProfesoresModule,
    NombreClaseModule,
    PagosModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
