import { EnumDepartamento, EnumTipoTurismo } from 'core/enums/enumeratios.enum'
import { Poligono } from 'core/value-objects/Poligono'

export namespace DTOsLugarTuristico {
  export interface Create {
    nombre: string
    departamento: EnumDepartamento
    tipo: EnumTipoTurismo
    geom: Poligono
    id_lugar_turistico: string
  }

  export interface Response {
    nombre: string
    departamento: EnumDepartamento
    tipo: EnumTipoTurismo
    geom: Poligono
    id_lugar_turistico?: string
  }
}
