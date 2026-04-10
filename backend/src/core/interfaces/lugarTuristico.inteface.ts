import { EnumDepartamento } from 'core/enums/enumeratios.enum'
import { LugarTuristico } from '../entities/LugarTuristico'

export abstract class ILugarTuristico {
  abstract create(data: LugarTuristico): Promise<LugarTuristico>
  abstract findLugarTuristicoForDepartamento(departamento: EnumDepartamento): Promise<boolean>
  abstract findAll(): Promise<LugarTuristico[]>
}
