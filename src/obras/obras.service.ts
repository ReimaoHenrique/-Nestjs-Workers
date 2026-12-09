import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateObraDto, UpdateObraDto } from './dto/obra.dto';

@Injectable()
export class ObrasService {
  constructor(private prisma: PrismaService) {}

  async create(createObraDto: CreateObraDto) {
    return this.prisma.obra.create({
      data: {
        ...createObraDto,
        dataInicio: new Date(createObraDto.dataInicio),
        previsaoTermino: createObraDto.previsaoTermino ? new Date(createObraDto.previsaoTermino) : null,
      },
    });
  }

  async findAll() {
    return this.prisma.obra.findMany({
      include: {
        _count: {
          select: { diarios: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const obra = await this.prisma.obra.findUnique({
      where: { id },
      include: {
        diarios: {
          orderBy: { numeroSequencial: 'desc' },
        },
      },
    });
    if (!obra) {
      throw new NotFoundException(`Obra com ID ${id} não encontrada`);
    }
    return obra;
  }

  async update(id: string, updateObraDto: UpdateObraDto) {
    await this.findOne(id);
    const data: any = { ...updateObraDto };
    if (data.dataInicio) {
      data.dataInicio = new Date(data.dataInicio);
    }
    if (data.previsaoTermino) {
      data.previsaoTermino = new Date(data.previsaoTermino);
    }
    return this.prisma.obra.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.obra.delete({
      where: { id },
    });
  }
}
