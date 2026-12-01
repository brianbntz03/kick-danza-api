import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Asistencia } from './entity/asistencia.entity';
import { CreateAsistenciaDto } from './dto/create-asistencia.dto';

@Injectable()
export class AsistenciaService {
  constructor(
    @InjectRepository(Asistencia)
    private repository: Repository<Asistencia>,
  ) {}

  async crearAsistencia(dto: CreateAsistenciaDto) {
    const asistencia = this.repository.create({
      alumno: { id: dto.alumnoId },
      nombreClase: { id: dto.nombreClaseId },
      fecha: dto.fecha ? new Date(dto.fecha) : new Date(),
      presente: dto.presente,
      pagoRelacionado: dto.pagoRelacionado ?? false,
    });
    return this.repository.save(asistencia);
  }

  async listarAsistencias() {
    return this.repository.find({
      relations: ['alumno', 'nombreClase'],
      order: { fecha: 'DESC' },
    });
  }

  async obtenerAsistenciasPorClase(nombreClaseId: number) {
    return this.repository.find({
      where: { nombreClase: { id: nombreClaseId } },
      relations: ['alumno'],
      order: { fecha: 'DESC' },
    });
  }

  async obtenerHistorialAlumno(alumnoId: number) {
    return this.repository.find({
      where: { alumno: { id: alumnoId } },
      relations: ['nombreClase'],
      order: { fecha: 'DESC' },
    });
  }
}
