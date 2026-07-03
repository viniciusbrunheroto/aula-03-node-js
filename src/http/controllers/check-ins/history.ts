import z from 'zod'
import type {FastifyRequest, FastifyReply} from 'fastify'
import { makeFetchUserCheckInsHistoryUseCase } from '@/use-cases/factories/make-fetch-user-check-ins-history-use-case.js'

export async function history(req: FastifyRequest, res: FastifyReply) {
    
  const checkInHistoryQuerySchema = z.object({
    page: z.coerce.number().min(1).default(1)
  })

  const {page} = checkInHistoryQuerySchema.parse(req.query)


  const FetchUserCheckInsHistoryUseCase = makeFetchUserCheckInsHistoryUseCase()
    
  const {checkIns} = await FetchUserCheckInsHistoryUseCase.execute({
    userId: req.user.sub,
    page,
  })
 
  return res.status(200).send({
    checkIns
  })
}