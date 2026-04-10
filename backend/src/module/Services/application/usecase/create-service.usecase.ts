import { IServiceInterface } from 'core/interfaces/services.interface'
import { ServiceDTOs } from '../DTOs/erviceDTOs'
import { Point } from 'core/value-objects/Poligono'
import { Services } from 'core/entities/Services'
import { Inject, Injectable } from '@nestjs/common'
import { SERVICE_REPOSITORY } from 'shared/const/token'

@Injectable()
export class CreateServiceUseCase {
  constructor(@Inject(SERVICE_REPOSITORY) private readonly serviceRepo: IServiceInterface) {}

  async execute(data: ServiceDTOs.Create): Promise<ServiceDTOs.Response> {
    const geomVO = new Point(data.geom.wkt)
    const service = new Services(
      data.id_lugar_turistico,
      data.nombre,
      data.tipo,
      geomVO,
      data.id_servicio
    )
    const newService = await this.serviceRepo.create(service)
    return newService.getPublicData
  }
}
