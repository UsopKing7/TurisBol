import { Injectable } from '@nestjs/common'
import { ServiceDTOs } from 'module/Services/application/DTOs/erviceDTOs'
import { CreateServiceUseCase } from 'module/Services/application/usecase/create-service.usecase'

@Injectable()
export class ServicesService {
  constructor(private readonly createServiceUseCase: CreateServiceUseCase) {}

  async create(data: ServiceDTOs.Create) {
    return await this.createServiceUseCase.execute(data)
  }
}
