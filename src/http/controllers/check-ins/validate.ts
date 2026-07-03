import z from 'zod'
import type {FastifyRequest, FastifyReply} from 'fastify'
import { makeValidateCheckInUseCase } from '@/use-cases/factories/make-validate-check-in-use-case.js'

export async function validate(req: FastifyRequest, res: FastifyReply) {

  const validateCheckInParamsSchema = z.object({
    checkInId: z.uuid(),
  })
    
  const {checkInId} = validateCheckInParamsSchema.parse(req.params)

  const ValidateCheckInUseCase = makeValidateCheckInUseCase()
    
  await ValidateCheckInUseCase.execute({
    checkInId
  })
 
  return res.status(204).send()
}