import { Injectable } from '@nestjs/common'
import { LugarTuristico } from 'core/entities/LugarTuristico'
import { EnumDepartamento } from 'core/enums/enumeratios.enum'
import { ILugarTuristico } from 'core/interfaces/lugarTuristico.inteface'
import { PrismaService } from 'shared/config/prisma.service'
import { v4 as uuidv4 } from 'uuid'

interface LugarTuristicoRow {
  id_lugar_turistico: string
  nombre: string
  departamento: string
  tipo: string
  geom: string
}

@Injectable()
export class LugarTuristicoPrisma implements ILugarTuristico {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: LugarTuristico): Promise<LugarTuristico> {
    const id = uuidv4()
    await this.prisma.db.$executeRaw`
      INSERT INTO "Lugares_turisticos" (
        "id_lugar_turistico",
        "nombre",
        "departamento",
        "tipo",
        "geom"
      )
      VALUES (
        ${id},
        ${data.nombre},
        ${data.departamento},
        ${data.tipo},
        ST_GeomFromText(${data.geom.wkt}, 4326)
      )
    `
    return data
  }

  async findLugarTuristicoForDepartamento(departamento: EnumDepartamento): Promise<boolean> {
    const lugarTuristico = await this.prisma.db.lugares_turisticos.findFirst({
      where: {
        departamento
      }
    })

    return !!lugarTuristico
  }

  async findAll(): Promise<any> {
    const lugares = await this.prisma.db.$queryRaw<LugarTuristicoRow[]>`
    SELECT 
      id_lugar_turistico,
      nombre,
      departamento,
      tipo,
      ST_AsGeoJSON(geom) as geom
    FROM "Lugares_turisticos";
  `

    return {
      type: 'FeatureCollection',
      features: lugares.map((l: LugarTuristicoRow) => ({
        type: 'Feature',
        geometry: JSON.parse(l.geom) as Record<string, unknown>,
        properties: {
          id: l.id_lugar_turistico,
          nombre: l.nombre,
          departamento: l.departamento,
          tipo: l.tipo
        }
      }))
    }
  }
}
