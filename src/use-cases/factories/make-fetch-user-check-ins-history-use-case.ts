import { PrismaCheckInsRepository } from '../../repositories/prisma/prisma-check-ins-repository.js'
import { GetUserMetricsUseCase } from '../get-user-metrics.js'


export function makeFetchUserCheckInsHistory () {
  const prismaCheckInsRepository = new PrismaCheckInsRepository()
  const useCase = new GetUserMetricsUseCase(prismaCheckInsRepository)

  return useCase
}