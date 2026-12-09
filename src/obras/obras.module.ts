import { Module } from '@nestjs/common';
import { ObrasService } from './obras.service';
import { ObrasController } from './obras.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { DiariosObraModule } from '../diarios-obra/diarios-obra.module';

@Module({
  imports: [PrismaModule, DiariosObraModule],
  controllers: [ObrasController],
  providers: [ObrasService],
  exports: [ObrasService],
})
export class ObrasModule {}
