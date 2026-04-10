import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { env } from 'shared/const/env'
import { json } from 'express'

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule)
  app.enableShutdownHooks()
  app.enableCors({
    origin: '*'
  })
  app.use(json({ limit: '10mb' }))
  await app.listen(env.PORT)
  console.table({
    URL: 'http://localhost:' + env.PORT
  })
}
void bootstrap()
