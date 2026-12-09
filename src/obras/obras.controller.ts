import { Controller, Get, Post, Body, Param, Patch, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ObrasService } from './obras.service';
import { DiariosObraService } from '../diarios-obra/diarios-obra.service';
import { CreateObraDto, UpdateObraDto } from './dto/obra.dto';
import { CreateDiarioObraDto } from '../diarios-obra/dto/diario-obra.dto';

@ApiTags('obras')
@Controller('obras')
export class ObrasController {
  constructor(
    private readonly obrasService: ObrasService,
    private readonly diariosObraService: DiariosObraService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma nova obra' })
  @ApiResponse({ status: 201, description: 'Obra criada com sucesso.' })
  create(@Body() createObraDto: CreateObraDto) {
    return this.obrasService.create(createObraDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as obras' })
  @ApiResponse({ status: 200, description: 'Lista de obras retornada com sucesso.' })
  findAll() {
    return this.obrasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar uma obra por ID (incluindo diários)' })
  @ApiResponse({ status: 200, description: 'Obra encontrada.' })
  @ApiResponse({ status: 404, description: 'Obra não encontrada.' })
  findOne(@Param('id') id: string) {
    return this.obrasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar uma obra' })
  @ApiResponse({ status: 200, description: 'Obra atualizada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Obra não encontrada.' })
  update(@Param('id') id: string, @Body() updateObraDto: UpdateObraDto) {
    return this.obrasService.update(id, updateObraDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir uma obra' })
  @ApiResponse({ status: 204, description: 'Obra excluída com sucesso.' })
  @ApiResponse({ status: 404, description: 'Obra não encontrada.' })
  remove(@Param('id') id: string) {
    return this.obrasService.remove(id);
  }

  // --- Rotas Aninhadas: Diários da Obra ---

  @Post(':obraId/diarios')
  @ApiOperation({ summary: 'Criar um Diário de Obra vinculado a esta obra' })
  @ApiResponse({ status: 201, description: 'Diário de Obra criado com sucesso.' })
  createDiario(
    @Param('obraId') obraId: string,
    @Body() createDiarioDto: CreateDiarioObraDto,
  ) {
    return this.diariosObraService.create({ ...createDiarioDto, obraId });
  }

  @Get(':obraId/diarios')
  @ApiOperation({ summary: 'Listar todos os Diários de Obra desta obra' })
  @ApiResponse({ status: 200, description: 'Lista de diários da obra.' })
  findAllDiarios(@Param('obraId') obraId: string) {
    return this.diariosObraService.findAll(obraId);
  }
}
