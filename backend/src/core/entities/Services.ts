import { EnumTipoServicio } from 'core/enums/enumeratios.enum'
import { Point } from 'core/value-objects/Poligono'
import { ServiceDTOs } from 'module/Services/application/DTOs/erviceDTOs'

export class Services {
  constructor(
    public id_lugar_turistico: string,
    public nombre: string,
    public tipo: EnumTipoServicio,
    public geom: Point,
    public readonly id_servicio: string
  ) {}

  get getPublicData(): ServiceDTOs.Response {
    return {
      id_lugar_turistico: this.id_lugar_turistico,
      nombre: this.nombre,
      tipo: this.tipo,
      geom: this.geom,
      id_servicio: this.id_servicio
    }
  }
}
