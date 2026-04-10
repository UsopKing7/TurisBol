import { Module } from '@nestjs/common'
import { PrismaModule } from 'shared/config/prisma.module'
import { LugarTuristicoController } from './controller/lugarTuristico.controller'
import { LugarTuristicoService } from './service/lugarTuristico.service'
import { CreateLugarTuristicoUseCase } from '../application/usecase/create-lugarTuristico.usecase'
import { ILugarTuristico } from 'core/interfaces/lugarTuristico.inteface'
import { LugarTuristicoPrisma } from './prisma/lugarTuristico.prisma'
import { AllLugaresTuristicosUseCase } from '../application/usecase/all-lugaresTuristicos.usecase'

@Module({
  imports: [PrismaModule],
  controllers: [LugarTuristicoController],
  providers: [
    LugarTuristicoService,
    CreateLugarTuristicoUseCase,
    AllLugaresTuristicosUseCase,
    {
      provide: ILugarTuristico,
      useClass: LugarTuristicoPrisma
    }
  ]
})
export class LugarTuristicoModule {}
