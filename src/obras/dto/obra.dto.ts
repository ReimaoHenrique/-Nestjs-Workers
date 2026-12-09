import { IsString, IsNotEmpty, IsOptional, IsInt, IsNumber, IsEnum, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StatusObra } from '../../common/enums';

export class CreateObraDto {
  @ApiProperty({ example: 'CTR-2026/001' })
  @IsString()
  @IsNotEmpty()
  numeroContrato: string;

  @ApiProperty({ example: 'Construção do Edifício Horizon' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'Prefeitura Municipal' })
  @IsString()
  @IsNotEmpty()
  contratante: string;

  @ApiProperty({ example: 'Eng. Carlos Silva' })
  @IsString()
  @IsNotEmpty()
  responsavelNome: string;

  @ApiPropertyOptional({ example: 'uuid-user-123' })
  @IsString()
  @IsOptional()
  responsavelId?: string;

  @ApiProperty({ example: 'Av. Paulista, 1000' })
  @IsString()
  @IsNotEmpty()
  endereco: string;

  @ApiPropertyOptional({ example: 'Bela Vista' })
  @IsString()
  @IsOptional()
  bairro?: string;

  @ApiProperty({ example: 'São Paulo' })
  @IsString()
  @IsNotEmpty()
  cidade: string;

  @ApiProperty({ example: 'SP' })
  @IsString()
  @IsNotEmpty()
  estado: string;

  @ApiProperty({ example: '2026-01-10T00:00:00.000Z' })
  @IsDateString()
  @IsNotEmpty()
  dataInicio: string;

  @ApiPropertyOptional({ example: '2027-01-10T00:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  previsaoTermino?: string;

  @ApiProperty({ example: 365 })
  @IsInt()
  @IsNotEmpty()
  prazoContratualDias: number;

  @ApiPropertyOptional({ example: 30 })
  @IsInt()
  @IsOptional()
  prazoDecorridoDias?: number;

  @ApiPropertyOptional({ example: 335 })
  @IsInt()
  @IsOptional()
  prazoAVencerDias?: number;

  @ApiPropertyOptional({ example: 8.2 })
  @IsNumber()
  @IsOptional()
  percentualPrazoDecorrido?: number;

  @ApiPropertyOptional({ enum: StatusObra, example: StatusObra.EM_ANDAMENTO })
  @IsEnum(StatusObra)
  @IsOptional()
  status?: StatusObra;

  @ApiPropertyOptional({ example: 'Obra iniciada conforme cronograma.' })
  @IsString()
  @IsOptional()
  observacao?: string;
}

export class UpdateObraDto {
  @ApiPropertyOptional({ example: 'CTR-2026/001' })
  @IsString()
  @IsOptional()
  numeroContrato?: string;

  @ApiPropertyOptional({ example: 'Construção do Edifício Horizon' })
  @IsString()
  @IsOptional()
  nome?: string;

  @ApiPropertyOptional({ example: 'Prefeitura Municipal' })
  @IsString()
  @IsOptional()
  contratante?: string;

  @ApiPropertyOptional({ example: 'Eng. Carlos Silva' })
  @IsString()
  @IsOptional()
  responsavelNome?: string;

  @ApiPropertyOptional({ example: 'uuid-user-123' })
  @IsString()
  @IsOptional()
  responsavelId?: string;

  @ApiPropertyOptional({ example: 'Av. Paulista, 1000' })
  @IsString()
  @IsOptional()
  endereco?: string;

  @ApiPropertyOptional({ example: 'Bela Vista' })
  @IsString()
  @IsOptional()
  bairro?: string;

  @ApiPropertyOptional({ example: 'São Paulo' })
  @IsString()
  @IsOptional()
  cidade?: string;

  @ApiPropertyOptional({ example: 'SP' })
  @IsString()
  @IsOptional()
  estado?: string;

  @ApiPropertyOptional({ example: '2026-01-10T00:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  dataInicio?: string;

  @ApiPropertyOptional({ example: '2027-01-10T00:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  previsaoTermino?: string;

  @ApiPropertyOptional({ example: 365 })
  @IsInt()
  @IsOptional()
  prazoContratualDias?: number;

  @ApiPropertyOptional({ example: 30 })
  @IsInt()
  @IsOptional()
  prazoDecorridoDias?: number;

  @ApiPropertyOptional({ example: 335 })
  @IsInt()
  @IsOptional()
  prazoAVencerDias?: number;

  @ApiPropertyOptional({ example: 8.2 })
  @IsNumber()
  @IsOptional()
  percentualPrazoDecorrido?: number;

  @ApiPropertyOptional({ enum: StatusObra, example: StatusObra.EM_ANDAMENTO })
  @IsEnum(StatusObra)
  @IsOptional()
  status?: StatusObra;

  @ApiPropertyOptional({ example: 'Obra iniciada conforme cronograma.' })
  @IsString()
  @IsOptional()
  observacao?: string;
}
