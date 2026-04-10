import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common'
import { LugarTuristicoService } from '../service/lugarTuristico.service'
import { type DTOsLugarTuristico } from '../../application/dtos/lugarTuristicoDTOs'

@Controller('api')
export class LugarTuristicoController {
  constructor(private readonly lugarTuristicoService: LugarTuristicoService) {}

  @Post('create/lugarTuristico')
  @HttpCode(201)
  async create(@Body() data: DTOsLugarTuristico.Create) {
    const lugarTuristico = await this.lugarTuristicoService.create(data)
    return { lugarTuristico }
  }

  @Get('lugaresTuristicos')
  @HttpCode(200)
  async getAll() {
    const lugaresTuristicos = await this.lugarTuristicoService.getAll()
    return { lugaresTuristicos }
  }
}
