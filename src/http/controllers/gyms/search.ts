import z from 'zod'
import type {FastifyRequest, FastifyReply} from 'fastify'
import { makeSearchGymsUseCase } from '@/use-cases/factories/make-search-gyms-use-case.js'

export async function search(req: FastifyRequest, res: FastifyReply) {
    
  const searchGymsQuerySchema = z.object({
    q: z.string(),
    page: z.coerce.number().min(1).default(1)
  })

  const {q, page} = searchGymsQuerySchema.parse(req.query)


  const CreateGymUseCase = makeSearchGymsUseCase()
    
  const {gyms} = await CreateGymUseCase.execute({
    query: q,
    page,
  })
 
  return res.status(200).send({
    gyms
  })
}