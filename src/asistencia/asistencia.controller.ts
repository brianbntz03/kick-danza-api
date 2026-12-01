import { Controller, Post, Get, Body, Param, Query } from '@nestjs/common';
import { AsistenciaService } from './asistencia.service';
import { CreateAsistenciaDto } from './dto/create-asistencia.dto';

@Controller('asistencias')
export class AsistenciaController {
  constructor(private readonly servicio: AsistenciaService) {}

  @Post()
  async crear(@Body() dto: CreateAsistenciaDto) {
    return await this.servicio.crearAsistencia(dto);
  }

  @Get()
  async listar() {
    return await this.servicio.listarAsistencias();
  }

  @Get('clase/:nombreClaseId')
  async porClase(@Param('nombreClaseId') nombreClaseId: number) {
    return await this.servicio.obtenerAsistenciasPorClase(+nombreClaseId);
  }

  @Get('alumno/:alumnoId')
  async porAlumno(@Param('alumnoId') alumnoId: number) {
    return await this.servicio.obtenerHistorialAlumno(+alumnoId);
  }
}
