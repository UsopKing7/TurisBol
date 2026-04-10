import { Services } from 'core/entities/Services'

export abstract class IServiceInterface {
  abstract create(data: Services): Promise<Services>
}
