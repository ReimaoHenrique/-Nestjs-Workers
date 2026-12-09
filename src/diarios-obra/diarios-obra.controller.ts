import { Controller, Get, Post, Body, Param, Patch, Delete, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { DiariosObraService } from './diarios-obra.service';
import { CreateDiarioObraDto, UpdateDiarioObraDto } from './dto/diario-obra.dto';

@ApiTags('diarios-obra')
@Controller('diarios-obra')
export class DiariosObraController {
  constructor(private readonly diariosObraService: DiariosObraService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo Diário de Obra (RDO) com itens opcionais' })
  @ApiResponse({ status: 201, description: 'Diário de Obra criado com sucesso.' })
  create(@Body() createDto: CreateDiarioObraDto) {
    return this.diariosObraService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os Diários de Obra (opcionalmente filtrado por obraId)' })
  @ApiQuery({ name: 'obraId', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Lista de diários retornada com sucesso.' })
  findAll(@Query('obraId') obraId?: string) {
    return this.diariosObraService.findAll(obraId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar um Diário de Obra por ID com todos os detalhes e relações' })
  @ApiResponse({ status: 200, description: 'Diário de Obra encontrado.' })
  @ApiResponse({ status: 404, description: 'Diário de Obra não encontrado.' })
  findOne(@Param('id') id: string) {
    return this.diariosObraService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar um Diário de Obra e suas relações' })
  @ApiResponse({ status: 200, description: 'Diário de Obra atualizado com sucesso.' })
  @ApiResponse({ status: 404, description: 'Diário de Obra não encontrado.' })
  update(@Param('id') id: string, @Body() updateDto: UpdateDiarioObraDto) {
    return this.diariosObraService.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir um Diário de Obra' })
  @ApiResponse({ status: 204, description: 'Diário de Obra excluído com sucesso.' })
  @ApiResponse({ status: 404, description: 'Diário de Obra não encontrado.' })
  remove(@Param('id') id: string) {
    return this.diariosObraService.remove(id);
  }
}
