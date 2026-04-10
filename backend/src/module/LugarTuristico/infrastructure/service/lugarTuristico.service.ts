import { Injectable } from '@nestjs/common'
import { DTOsLugarTuristico } from 'module/LugarTuristico/application/dtos/lugarTuristicoDTOs'
import { AllLugaresTuristicosUseCase } from 'module/LugarTuristico/application/usecase/all-lugaresTuristicos.usecase'
import { CreateLugarTuristicoUseCase } from 'module/LugarTuristico/application/usecase/create-lugarTuristico.usecase'

@Injectable()
export class LugarTuristicoService {
  constructor(
    private readonly crateLugarTuristicoUseCase: CreateLugarTuristicoUseCase,
    private readonly allLugaresTuristicosUseCase: AllLugaresTuristicosUseCase
  ) {}

  async create(data: DTOsLugarTuristico.Create) {
    return await this.crateLugarTuristicoUseCase.execute(data)
  }

  async getAll() {
    return await this.allLugaresTuristicosUseCase.execute()
  }
}
