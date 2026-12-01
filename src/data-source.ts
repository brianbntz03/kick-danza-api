import { DataSource } from 'typeorm';
import { Alumnos } from './alumnos/entity/alumnos.entity';
import { Actividad } from './actividades/entity/actividad.entity';
import { NombreClase } from './nombre-clase/entity/nombre-clase.entity';
import { Profesores } from './profesores/entity/profesores.entity';
import { Pagos } from './pagos/entity/pagos.entity';
import { Asistencia } from './asistencia/entity/asistencia.entity';

// Configuración SQLite - sin servidor externo necesario
// Ideal para desarrollo, testing y pruebas inmediatas
export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'database.sqlite', // Se creará automáticamente en la raíz
  // MISMO esquema de entidades que usaría PostgreSQL
  entities: [Alumnos, Actividad, NombreClase, Profesores, Pagos, Asistencia],
  // synchronize: true para crear tablas automáticamente en dev
  synchronize: process.env.NODE_ENV !== 'production',
  // Sin logs de consola para menor overhead
  logging: false,
  // Cache de queries
  cache: true,
});
