import { Module } from '@nestjs/common'
import { PrismaModule } from 'shared/config/prisma.module'
import { ServiceController } from './controller/service.controller'
import { ServicesService } from './service/services.service'
import { CreateServiceUseCase } from '../application/usecase/create-service.usecase'
import { ServicePrisma } from './prisma/service.prisma'
import { SERVICE_REPOSITORY } from 'shared/const/token'

@Module({
  imports: [PrismaModule],
  controllers: [ServiceController],
  providers: [
    ServicesService,
    CreateServiceUseCase,
    {
      provide: SERVICE_REPOSITORY,
      useClass: ServicePrisma
    }
  ]
})
export class ServiceModule {}
