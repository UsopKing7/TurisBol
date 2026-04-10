import { Injectable } from '@nestjs/common'
import { Services } from 'core/entities/Services'
import { IServiceInterface } from 'core/interfaces/services.interface'
import { PrismaService } from 'shared/config/prisma.service'
import { v4 as uuidv4 } from 'uuid'

@Injectable()
@Injectable()
export class ServicePrisma implements IServiceInterface {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Services): Promise<Services> {
    const id = uuidv4()

    await this.prisma.db.$executeRaw`
      INSERT INTO "Servicios" (
        "id_servicio",
        "id_lugar_turistico",
        "nombre",
        "tipo",
        "geom"
      ) VALUES (
        ${id},
        ${data.id_lugar_turistico},
        ${data.nombre},
        ${data.tipo},
        ST_GeomFromText(${data.geom.wkt}, 4326)
      )
    `

    return data
  }
}
