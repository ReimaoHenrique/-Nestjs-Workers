import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDiarioObraDto, UpdateDiarioObraDto } from './dto/diario-obra.dto';

@Injectable()
export class DiariosObraService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateDiarioObraDto) {
    const obra = await this.prisma.obra.findUnique({ where: { id: dto.obraId } });
    if (!obra) {
      throw new NotFoundException(`Obra com ID ${dto.obraId} não encontrada`);
    }

    const {
      climas,
      efetivos,
      equipamentos,
      atividades,
      ocorrencias,
      comentarios,
      fotos,
      assinaturas,
      data,
      ...headerData
    } = dto;

    return this.prisma.diarioObra.create({
      data: {
        ...headerData,
        data: new Date(data),
        climas: climas ? { create: climas } : undefined,
        efetivos: efetivos ? { create: efetivos } : undefined,
        equipamentos: equipamentos ? { create: equipamentos } : undefined,
        atividades: atividades ? { create: atividades } : undefined,
        ocorrencias: ocorrencias ? { create: ocorrencias } : undefined,
        comentarios: comentarios ? { create: comentarios.map(c => ({ ...c, dataHora: c.dataHora ? new Date(c.dataHora) : null })) } : undefined,
        fotos: fotos ? { create: fotos.map(f => ({ ...f, dataCaptura: f.dataCaptura ? new Date(f.dataCaptura) : null })) } : undefined,
        assinaturas: assinaturas ? { create: assinaturas } : undefined,
      },
      include: {
        obra: true,
        climas: true,
        efetivos: true,
        equipamentos: true,
        atividades: true,
        ocorrencias: true,
        comentarios: true,
        fotos: true,
        assinaturas: true,
      },
    });
  }

  async findAll(obraId?: string) {
    return this.prisma.diarioObra.findMany({
      where: obraId ? { obraId } : undefined,
      include: {
        obra: true,
        _count: {
          select: {
            climas: true,
            efetivos: true,
            equipamentos: true,
            atividades: true,
            ocorrencias: true,
            comentarios: true,
            fotos: true,
            assinaturas: true,
          },
        },
      },
      orderBy: [{ obraId: 'asc' }, { numeroSequencial: 'desc' }],
    });
  }

  async findOne(id: string) {
    const diario = await this.prisma.diarioObra.findUnique({
      where: { id },
      include: {
        obra: true,
        climas: true,
        efetivos: true,
        equipamentos: true,
        atividades: true,
        ocorrencias: true,
        comentarios: true,
        fotos: true,
        assinaturas: true,
      },
    });

    if (!diario) {
      throw new NotFoundException(`Diário de Obra com ID ${id} não encontrado`);
    }

    return diario;
  }

  async update(id: string, dto: UpdateDiarioObraDto) {
    await this.findOne(id);

    const {
      climas,
      efetivos,
      equipamentos,
      atividades,
      ocorrencias,
      comentarios,
      fotos,
      assinaturas,
      data,
      ...headerData
    } = dto;

    return this.prisma.$transaction(async (tx) => {
      if (climas !== undefined) {
        await tx.registroClima.deleteMany({ where: { diarioId: id } });
      }
      if (efetivos !== undefined) {
        await tx.efetivoDiario.deleteMany({ where: { diarioId: id } });
      }
      if (equipamentos !== undefined) {
        await tx.equipamentoDiario.deleteMany({ where: { diarioId: id } });
      }
      if (atividades !== undefined) {
        await tx.atividadeExecutada.deleteMany({ where: { diarioId: id } });
      }
      if (ocorrencias !== undefined) {
        await tx.ocorrenciaDiario.deleteMany({ where: { diarioId: id } });
      }
      if (comentarios !== undefined) {
        await tx.comentarioDiario.deleteMany({ where: { diarioId: id } });
      }
      if (fotos !== undefined) {
        await tx.fotoDiario.deleteMany({ where: { diarioId: id } });
      }
      if (assinaturas !== undefined) {
        await tx.assinaturaDiario.deleteMany({ where: { diarioId: id } });
      }

      return tx.diarioObra.update({
        where: { id },
        data: {
          ...headerData,
          data: data ? new Date(data) : undefined,
          climas: climas ? { create: climas } : undefined,
          efetivos: efetivos ? { create: efetivos } : undefined,
          equipamentos: equipamentos ? { create: equipamentos } : undefined,
          atividades: atividades ? { create: atividades } : undefined,
          ocorrencias: ocorrencias ? { create: ocorrencias } : undefined,
          comentarios: comentarios ? { create: comentarios.map(c => ({ ...c, dataHora: c.dataHora ? new Date(c.dataHora) : null })) } : undefined,
          fotos: fotos ? { create: fotos.map(f => ({ ...f, dataCaptura: f.dataCaptura ? new Date(f.dataCaptura) : null })) } : undefined,
          assinaturas: assinaturas ? { create: assinaturas } : undefined,
        },
        include: {
          obra: true,
          climas: true,
          efetivos: true,
          equipamentos: true,
          atividades: true,
          ocorrencias: true,
          comentarios: true,
          fotos: true,
          assinaturas: true,
        },
      });
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.diarioObra.delete({
      where: { id },
    });
  }
}
