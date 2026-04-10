import { Injectable } from '@nestjs/common'
import { ILugarTuristico } from 'core/interfaces/lugarTuristico.inteface'

@Injectable()
export class AllLugaresTuristicosUseCase {
  constructor(private readonly lugarTuristicoRepository: ILugarTuristico) {}

  async execute() {
    return await this.lugarTuristicoRepository.findAll()
  }
}
