import { Module } from '@nestjs/common';
import { DiariosObraService } from './diarios-obra.service';
import { DiariosObraController } from './diarios-obra.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [DiariosObraController],
  providers: [DiariosObraService],
  exports: [DiariosObraService],
})
export class DiariosObraModule {}
