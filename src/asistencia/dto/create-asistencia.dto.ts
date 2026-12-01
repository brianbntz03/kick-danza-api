import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDate, IsOptional, IsNumber } from 'class-validator';

export class CreateAsistenciaDto {
  @ApiProperty()
  @IsNumber()
  alumnoId: number;

  @ApiProperty()
  @IsNumber()
  nombreClaseId: number;

  @ApiPropertyOptional({ type: Date })
  @IsOptional()
  @IsDate()
  fecha?: Date;

  @ApiProperty()
  @IsBoolean()
  presente: boolean;

  @ApiPropertyOptional({ type: Boolean })
  @IsOptional()
  @IsBoolean()
  pagoRelacionado?: boolean;
}
