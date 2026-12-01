import { ApiProperty } from '@nestjs/swagger';
import { EstadoPago, TipoPago } from '../entity/pagos.entity';
import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';

export class ActualizarEstadoDto {
  @ApiProperty({
    enum: EstadoPago,
  })
  @IsEnum(EstadoPago)
  @IsNotEmpty()
  status?: EstadoPago;

  @ApiProperty({ required: false })
  @IsOptional()
  fechaActualizacion?: Date;

  @ApiProperty({ enum: TipoPago })
  @IsEnum(TipoPago)
  @IsNotEmpty()
  tipo?: TipoPago;
}
