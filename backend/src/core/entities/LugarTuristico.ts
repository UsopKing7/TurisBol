import { Poligono } from 'core/value-objects/Poligono'
import { EnumDepartamento, EnumTipoTurismo } from '../enums/enumeratios.enum'
import { DTOsLugarTuristico } from 'module/LugarTuristico/application/dtos/lugarTuristicoDTOs'

export class LugarTuristico {
  constructor(
    public nombre: string,
    public departamento: EnumDepartamento,
    public tipo: EnumTipoTurismo,
    public geom: Poligono,
    public id_lugar_turistico: string
  ) {}

  get getPublicData(): DTOsLugarTuristico.Response {
    return {
      nombre: this.nombre,
      departamento: this.departamento,
      tipo: this.tipo,
      geom: this.geom,
      id_lugar_turistico: this.id_lugar_turistico
    }
  }
}
