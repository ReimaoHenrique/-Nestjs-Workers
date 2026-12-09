import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsInt,
  IsNumber,
  IsBoolean,
  IsEnum,
  IsDateString,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  StatusDiario,
  Turno,
  CondicaoClimatica,
  CategoriaMaoObra,
  StatusAtividade,
  TipoOcorrencia,
  PapelAssinatura,
} from '../../common/enums';
import { Type } from 'class-transformer';

export class RegistroClimaDto {
  @ApiProperty({ enum: Turno, example: Turno.MANHA })
  @IsEnum(Turno)
  @IsNotEmpty()
  turno: Turno;

  @ApiPropertyOptional({ example: 'Ensolarado com nuvens' })
  @IsString()
  @IsOptional()
  tempo?: string;

  @ApiPropertyOptional({ enum: CondicaoClimatica, example: CondicaoClimatica.CLARO })
  @IsEnum(CondicaoClimatica)
  @IsOptional()
  condicao?: CondicaoClimatica;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  praticavel?: boolean;

  @ApiPropertyOptional({ example: 'Bom para execução' })
  @IsString()
  @IsOptional()
  observacao?: string;
}

export class EfetivoDiarioDto {
  @ApiProperty({ example: 'Pedreiro' })
  @IsString()
  @IsNotEmpty()
  funcao: string;

  @ApiPropertyOptional({ enum: CategoriaMaoObra, example: CategoriaMaoObra.PROPRIA })
  @IsEnum(CategoriaMaoObra)
  @IsOptional()
  categoria?: CategoriaMaoObra;

  @ApiPropertyOptional({ example: 'Construtora ABC' })
  @IsString()
  @IsOptional()
  empresa?: string;

  @ApiPropertyOptional({ example: 5 })
  @IsInt()
  @IsOptional()
  quantidade?: number;
}

export class EquipamentoDiarioDto {
  @ApiProperty({ example: 'Betoneira 400L' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiPropertyOptional({ example: 2 })
  @IsInt()
  @IsOptional()
  quantidade?: number;

  @ApiPropertyOptional({ example: '08:00' })
  @IsString()
  @IsOptional()
  horaInicio?: string;

  @ApiPropertyOptional({ example: '17:00' })
  @IsString()
  @IsOptional()
  horaFim?: string;

  @ApiPropertyOptional({ example: 8.0 })
  @IsNumber()
  @IsOptional()
  totalHoras?: number;

  @ApiPropertyOptional({ example: 'Em uso na fundação' })
  @IsString()
  @IsOptional()
  observacao?: string;
}

export class AtividadeExecutadaDto {
  @ApiPropertyOptional({ example: '1.2' })
  @IsString()
  @IsOptional()
  item?: string;

  @ApiProperty({ example: 'Concretagem de pilares' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiPropertyOptional({ example: 'Executado 50m³ de concreto' })
  @IsString()
  @IsOptional()
  realizado?: string;

  @ApiPropertyOptional({ example: 85.0 })
  @IsNumber()
  @IsOptional()
  porcentagem?: number;

  @ApiPropertyOptional({ enum: StatusAtividade, example: StatusAtividade.EM_ANDAMENTO })
  @IsEnum(StatusAtividade)
  @IsOptional()
  status?: StatusAtividade;

  @ApiPropertyOptional({ example: 'Bloco A' })
  @IsString()
  @IsOptional()
  bloco?: string;

  @ApiPropertyOptional({ example: '2º Pavimento' })
  @IsString()
  @IsOptional()
  pavimento?: string;

  @ApiPropertyOptional({ example: 'Apartamento 201' })
  @IsString()
  @IsOptional()
  unidadeLocal?: string;

  @ApiPropertyOptional({ example: 'Eixo 3' })
  @IsString()
  @IsOptional()
  localDetalhe?: string;

  @ApiPropertyOptional({ example: '08:00' })
  @IsString()
  @IsOptional()
  horaInicio?: string;

  @ApiPropertyOptional({ example: '16:00' })
  @IsString()
  @IsOptional()
  horaFim?: string;

  @ApiPropertyOptional({ example: 8.0 })
  @IsNumber()
  @IsOptional()
  totalHoras?: number;

  @ApiPropertyOptional({ example: 'Concluído sem intercorrências' })
  @IsString()
  @IsOptional()
  comentario?: string;

  @ApiPropertyOptional({ example: '5 pedreiros, 10 serventes' })
  @IsString()
  @IsOptional()
  maoDeObraResumo?: string;

  @ApiPropertyOptional({ example: '{}' })
  @IsString()
  @IsOptional()
  camposPersonalizados?: string;
}

export class OcorrenciaDiarioDto {
  @ApiPropertyOptional({ enum: TipoOcorrencia, example: TipoOcorrencia.ATRASO })
  @IsEnum(TipoOcorrencia)
  @IsOptional()
  tipo?: TipoOcorrencia;

  @ApiProperty({ example: 'Chuva forte no período da tarde paralisou atividades externas.' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiPropertyOptional({ example: 'chuva,paralisacao' })
  @IsString()
  @IsOptional()
  tags?: string;

  @ApiPropertyOptional({ example: '14:00' })
  @IsString()
  @IsOptional()
  horaInicio?: string;

  @ApiPropertyOptional({ example: '16:00' })
  @IsString()
  @IsOptional()
  horaFim?: string;

  @ApiPropertyOptional({ example: 2.0 })
  @IsNumber()
  @IsOptional()
  totalHoras?: number;

  @ApiPropertyOptional({ example: '{}' })
  @IsString()
  @IsOptional()
  camposPersonalizados?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  impactaPrazo?: boolean;
}

export class ComentarioDiarioDto {
  @ApiProperty({ example: 'Fiscal João' })
  @IsString()
  @IsNotEmpty()
  autorNome: string;

  @ApiProperty({ example: 'Revisado e aprovado o trecho de fundação.' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiPropertyOptional({ example: '2026-03-30T10:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  dataHora?: string;

  @ApiPropertyOptional({ example: '{}' })
  @IsString()
  @IsOptional()
  camposPersonalizados?: string;
}

export class FotoDiarioDto {
  @ApiProperty({ example: 'foto-uuid-xyz' })
  @IsString()
  @IsNotEmpty()
  fotoId: string;

  @ApiPropertyOptional({ example: 'https://storage.example.com/fotos/123.jpg' })
  @IsString()
  @IsOptional()
  url?: string;

  @ApiPropertyOptional({ example: 'Bloco A' })
  @IsString()
  @IsOptional()
  bloco?: string;

  @ApiPropertyOptional({ example: 'Térreo' })
  @IsString()
  @IsOptional()
  pavimento?: string;

  @ApiPropertyOptional({ example: 'Hall de entrada' })
  @IsString()
  @IsOptional()
  unidadeLocal?: string;

  @ApiPropertyOptional({ example: 'Vista geral da fachada' })
  @IsString()
  @IsOptional()
  legenda?: string;

  @ApiPropertyOptional({ example: -23.55052 })
  @IsNumber()
  @IsOptional()
  latitude?: number;

  @ApiPropertyOptional({ example: -46.633308 })
  @IsNumber()
  @IsOptional()
  longitude?: number;

  @ApiPropertyOptional({ example: '2026-03-30T14:30:00.000Z' })
  @IsDateString()
  @IsOptional()
  dataCaptura?: string;
}

export class AssinaturaDiarioDto {
  @ApiProperty({ enum: PapelAssinatura, example: PapelAssinatura.RESPONSAVEL_TECNICO })
  @IsEnum(PapelAssinatura)
  @IsNotEmpty()
  papel: PapelAssinatura;

  @ApiProperty({ example: 'Eng. Carlos Silva' })
  @IsString()
  @IsNotEmpty()
  signatarioNome: string;

  @ApiPropertyOptional({ example: 'user-id-123' })
  @IsString()
  @IsOptional()
  signatarioId?: string;

  @ApiPropertyOptional({ example: 'https://storage.example.com/signatures/123.png' })
  @IsString()
  @IsOptional()
  assinaturaUrl?: string;

  @ApiPropertyOptional({ example: '<svg>...</svg>' })
  @IsString()
  @IsOptional()
  assinaturaSvg?: string;

  @ApiPropertyOptional({ example: 'sha256hash...' })
  @IsString()
  @IsOptional()
  hashValidacao?: string;
}

export class CreateDiarioObraDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @IsNotEmpty()
  numeroSequencial: number;

  @ApiProperty({ example: '2026-03-30T00:00:00.000Z' })
  @IsDateString()
  @IsNotEmpty()
  data: string;

  @ApiPropertyOptional({ example: 'Segunda-feira' })
  @IsString()
  @IsOptional()
  diaSemana?: string;

  @ApiPropertyOptional({ enum: StatusDiario, example: StatusDiario.RASCUNHO })
  @IsEnum(StatusDiario)
  @IsOptional()
  status?: StatusDiario;

  @ApiPropertyOptional({ example: '07:30' })
  @IsString()
  @IsOptional()
  horaEntrada?: string;

  @ApiPropertyOptional({ example: '17:30' })
  @IsString()
  @IsOptional()
  horaSaida?: string;

  @ApiPropertyOptional({ example: '12:00' })
  @IsString()
  @IsOptional()
  intervaloInicio?: string;

  @ApiPropertyOptional({ example: '13:00' })
  @IsString()
  @IsOptional()
  intervaloFim?: string;

  @ApiPropertyOptional({ example: '08:00' })
  @IsString()
  @IsOptional()
  horasTrabalhadas?: string;

  @ApiPropertyOptional({ example: 'Nenhuma ocorrência grave.' })
  @IsString()
  @IsOptional()
  observacoesGerais?: string;

  @ApiPropertyOptional({ example: 'Mestre João' })
  @IsString()
  @IsOptional()
  criadoPorNome?: string;

  @ApiPropertyOptional({ example: 'user-id-456' })
  @IsString()
  @IsOptional()
  criadoPorId?: string;

  @ApiPropertyOptional({ example: 'Mestre João' })
  @IsString()
  @IsOptional()
  atualizadoPorNome?: string;

  @ApiPropertyOptional({ example: 'user-id-456' })
  @IsString()
  @IsOptional()
  atualizadoPorId?: string;

  @ApiProperty({ example: 'uuid-obra-123' })
  @IsString()
  @IsNotEmpty()
  obraId: string;

  @ApiPropertyOptional({ type: [RegistroClimaDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RegistroClimaDto)
  @IsOptional()
  climas?: RegistroClimaDto[];

  @ApiPropertyOptional({ type: [EfetivoDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EfetivoDiarioDto)
  @IsOptional()
  efetivos?: EfetivoDiarioDto[];

  @ApiPropertyOptional({ type: [EquipamentoDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EquipamentoDiarioDto)
  @IsOptional()
  equipamentos?: EquipamentoDiarioDto[];

  @ApiPropertyOptional({ type: [AtividadeExecutadaDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AtividadeExecutadaDto)
  @IsOptional()
  atividades?: AtividadeExecutadaDto[];

  @ApiPropertyOptional({ type: [OcorrenciaDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OcorrenciaDiarioDto)
  @IsOptional()
  ocorrencias?: OcorrenciaDiarioDto[];

  @ApiPropertyOptional({ type: [ComentarioDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ComentarioDiarioDto)
  @IsOptional()
  comentarios?: ComentarioDiarioDto[];

  @ApiPropertyOptional({ type: [FotoDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FotoDiarioDto)
  @IsOptional()
  fotos?: FotoDiarioDto[];

  @ApiPropertyOptional({ type: [AssinaturaDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AssinaturaDiarioDto)
  @IsOptional()
  assinaturas?: AssinaturaDiarioDto[];
}

export class UpdateDiarioObraDto {
  @ApiPropertyOptional({ example: 1 })
  @IsInt()
  @IsOptional()
  numeroSequencial?: number;

  @ApiPropertyOptional({ example: '2026-03-30T00:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  data?: string;

  @ApiPropertyOptional({ example: 'Segunda-feira' })
  @IsString()
  @IsOptional()
  diaSemana?: string;

  @ApiPropertyOptional({ enum: StatusDiario, example: StatusDiario.RASCUNHO })
  @IsEnum(StatusDiario)
  @IsOptional()
  status?: StatusDiario;

  @ApiPropertyOptional({ example: '07:30' })
  @IsString()
  @IsOptional()
  horaEntrada?: string;

  @ApiPropertyOptional({ example: '17:30' })
  @IsString()
  @IsOptional()
  horaSaida?: string;

  @ApiPropertyOptional({ example: '12:00' })
  @IsString()
  @IsOptional()
  intervaloInicio?: string;

  @ApiPropertyOptional({ example: '13:00' })
  @IsString()
  @IsOptional()
  intervaloFim?: string;

  @ApiPropertyOptional({ example: '08:00' })
  @IsString()
  @IsOptional()
  horasTrabalhadas?: string;

  @ApiPropertyOptional({ example: 'Nenhuma ocorrência grave.' })
  @IsString()
  @IsOptional()
  observacoesGerais?: string;

  @ApiPropertyOptional({ example: 'Mestre João' })
  @IsString()
  @IsOptional()
  atualizadoPorNome?: string;

  @ApiPropertyOptional({ example: 'user-id-456' })
  @IsString()
  @IsOptional()
  atualizadoPorId?: string;

  @ApiPropertyOptional({ type: [RegistroClimaDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RegistroClimaDto)
  @IsOptional()
  climas?: RegistroClimaDto[];

  @ApiPropertyOptional({ type: [EfetivoDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EfetivoDiarioDto)
  @IsOptional()
  efetivos?: EfetivoDiarioDto[];

  @ApiPropertyOptional({ type: [EquipamentoDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EquipamentoDiarioDto)
  @IsOptional()
  equipamentos?: EquipamentoDiarioDto[];

  @ApiPropertyOptional({ type: [AtividadeExecutadaDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AtividadeExecutadaDto)
  @IsOptional()
  atividades?: AtividadeExecutadaDto[];

  @ApiPropertyOptional({ type: [OcorrenciaDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OcorrenciaDiarioDto)
  @IsOptional()
  ocorrencias?: OcorrenciaDiarioDto[];

  @ApiPropertyOptional({ type: [ComentarioDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ComentarioDiarioDto)
  @IsOptional()
  comentarios?: ComentarioDiarioDto[];

  @ApiPropertyOptional({ type: [FotoDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FotoDiarioDto)
  @IsOptional()
  fotos?: FotoDiarioDto[];

  @ApiPropertyOptional({ type: [AssinaturaDiarioDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AssinaturaDiarioDto)
  @IsOptional()
  assinaturas?: AssinaturaDiarioDto[];
}
