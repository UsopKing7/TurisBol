import { Poligono } from 'core/value-objects/Poligono'
import { ILugarTuristico } from '../../../../core/interfaces/lugarTuristico.inteface'
import { DTOsLugarTuristico } from '../dtos/lugarTuristicoDTOs'
import { LugarTuristico } from 'core/entities/LugarTuristico'
import { EnumDepartamento } from 'core/enums/enumeratios.enum'
import { Injectable } from '@nestjs/common'

@Injectable()
export class CreateLugarTuristicoUseCase {
  constructor(private readonly lugarTuristicoRepository: ILugarTuristico) {}

  async execute(data: DTOsLugarTuristico.Create): Promise<DTOsLugarTuristico.Response> {
    await this.ensureSingleLugarPerDepartamento(data.departamento)
    const geomVO = new Poligono(data.geom.wkt)
    const id_lugar_turistico = data.id_lugar_turistico
    const lugarTuristico = new LugarTuristico(
      data.nombre,
      data.departamento,
      data.tipo,
      geomVO,
      id_lugar_turistico
    )
    const newLugarTuristico = await this.lugarTuristicoRepository.create(lugarTuristico)
    return newLugarTuristico.getPublicData
  }

  private async ensureSingleLugarPerDepartamento(departamento: EnumDepartamento) {
    const lugarTuristicoExists =
      await this.lugarTuristicoRepository.findLugarTuristicoForDepartamento(departamento)
    if (lugarTuristicoExists)
      throw new Error(`Ya existe un lugar turístico principal para el departamento ${departamento}`)
  }
}
