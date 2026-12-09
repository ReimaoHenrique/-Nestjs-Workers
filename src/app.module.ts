import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { ObrasModule } from './obras/obras.module';
import { DiariosObraModule } from './diarios-obra/diarios-obra.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ObrasModule,
    DiariosObraModule,
  ],
})
export class AppModule {}
