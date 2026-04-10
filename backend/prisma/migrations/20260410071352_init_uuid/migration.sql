-- CreateEnum
CREATE TYPE "TipoServicio" AS ENUM ('HOTEL', 'RESTAURANTE', 'HOSPITAL', 'GASOLINA');

-- CreateEnum
CREATE TYPE "TipoTurismo" AS ENUM ('CULTURA', 'NATURAL', 'HISTORICO');

-- CreateEnum
CREATE TYPE "Departamento" AS ENUM ('LA_PAZ', 'COCHABAMBA', 'SANTA_CRUZ', 'ORURO', 'POTOSI', 'TARIJA', 'CHUQUISACA', 'BENI', 'PANDO');

-- CreateTable
CREATE TABLE "Lugares_turisticos" (
    "id_lugar_turistico" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "departamento" "Departamento" NOT NULL,
    "tipo" "TipoTurismo" NOT NULL,
    "geom" geometry NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lugares_turisticos_pkey" PRIMARY KEY ("id_lugar_turistico")
);

-- CreateTable
CREATE TABLE "Servicios" (
    "id_servicio" TEXT NOT NULL,
    "id_lugar_turistico" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoServicio" NOT NULL,
    "geom" geometry NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Servicios_pkey" PRIMARY KEY ("id_servicio")
);

-- CreateTable
CREATE TABLE "Rutas" (
    "id_ruta" TEXT NOT NULL,
    "id_lugar_turistico" TEXT NOT NULL,
    "origen" TEXT NOT NULL,
    "destino" TEXT NOT NULL,
    "distancia_km" TEXT NOT NULL,
    "distancia_min" TEXT NOT NULL,
    "geom" geometry NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Rutas_pkey" PRIMARY KEY ("id_ruta")
);

-- AddForeignKey
ALTER TABLE "Servicios" ADD CONSTRAINT "Servicios_id_lugar_turistico_fkey" FOREIGN KEY ("id_lugar_turistico") REFERENCES "Lugares_turisticos"("id_lugar_turistico") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rutas" ADD CONSTRAINT "Rutas_id_lugar_turistico_fkey" FOREIGN KEY ("id_lugar_turistico") REFERENCES "Lugares_turisticos"("id_lugar_turistico") ON DELETE CASCADE ON UPDATE CASCADE;
