import { Body, Controller, HttpCode, Param, Post } from '@nestjs/common'
import { ServicesService } from '../service/services.service'
import { type ServiceDTOs } from 'module/Services/application/DTOs/erviceDTOs'

@Controller('api')
export class ServiceController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post('create/service/lugarTuristico/:id_lugar_turistico')
  @HttpCode(201)
  async create(
    @Param('id_lugar_turistico') id_lugar_turistico: string,
    @Body() data: ServiceDTOs.Create
  ) {
    data.id_lugar_turistico = id_lugar_turistico
    const service = await this.servicesService.create(data)
    return { service }
  }
}
