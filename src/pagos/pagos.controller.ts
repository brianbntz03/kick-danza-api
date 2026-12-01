import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Param,
  Patch,
} from '@nestjs/common';
import { PagosService } from './pagos.service';
import { CreatePagoDto } from './dto/create-pagos.dto';
import { ActualizarEstadoDto } from './dto/actualizar-estado.dto';

@Controller('pagos')
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}

  @Get()
  getAll() {
    return this.pagosService.getPagos();
  }

  @Post()
  crear(@Body() dto: CreatePagoDto) {
    return this.pagosService.crearPago(dto);
  }

  @Patch(':id')
  actualizarEstado(@Param('id') id: number, @Body() dto: ActualizarEstadoDto) {
    return this.pagosService.actualizarEstado(id, dto);
  }

  @Delete(':id')
  eliminarPago(@Param('id') id: number) {
    return this.pagosService.eliminarPago(id);
  }
}
