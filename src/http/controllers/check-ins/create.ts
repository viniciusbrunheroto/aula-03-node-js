import z from 'zod'
import type {FastifyRequest, FastifyReply} from 'fastify'
import { makeCheckInUseCase } from '@/use-cases/factories/make-check-in-use-case.js'

export async function create(req: FastifyRequest, res: FastifyReply) {

  const createCheckInParamsSchema = z.object({
    gymId: z.uuid(),
  })
    
  const createCheckInBodySchema = z.object({
    latitude: z.number().refine(value => {
      return Math.abs(value) <= 90
    }),
    longitude: z.number().refine(value => {
      return Math.abs(value) <= 180
    })
  })

  const {gymId} = createCheckInParamsSchema.parse(req.params)
  const {latitude, longitude} = createCheckInBodySchema.parse(req.body)

  const checkInUseCase = makeCheckInUseCase()
    
  await checkInUseCase.execute({
    gymId,
    userId: req.user.sub,
    userLatitude: latitude,
    userLongitude: longitude,
  })
 
  return res.status(201).send()
}