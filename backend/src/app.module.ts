import { Module } from '@nestjs/common'
import { LugarTuristicoModule } from 'module/LugarTuristico/infrastructure/lugarTuristico.module'
import { ServiceModule } from 'module/Services/infrastructure/service.module'
import { PrismaModule } from 'shared/config/prisma.module'

@Module({
  imports: [PrismaModule, LugarTuristicoModule, ServiceModule]
})
export class AppModule {}
