import { EnumTipoServicio } from 'core/enums/enumeratios.enum'
import { Point } from 'core/value-objects/Poligono'

export namespace ServiceDTOs {
  export interface Create {
    id_lugar_turistico: string
    nombre: string
    tipo: EnumTipoServicio
    geom: Point
    id_servicio: string
  }

  export interface Response {
    id_lugar_turistico: string
    nombre: string
    tipo: EnumTipoServicio
    geom: Point
    id_servicio: string
  }
}
