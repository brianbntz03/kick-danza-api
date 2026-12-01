import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Alumnos } from '../../alumnos/entity/alumnos.entity';
import { NombreClase } from '../../nombre-clase/entity/nombre-clase.entity';

@Entity('asistencias')
export class Asistencia {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Alumnos)
  alumno: Alumnos;

  @ManyToOne(() => NombreClase)
  nombreClase: NombreClase;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ default: true })
  presente: boolean;

  @Column({ type: 'boolean', default: false, nullable: true })
  pagoRelacionado: boolean | null;

  @Column({ type: 'date', default: 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
