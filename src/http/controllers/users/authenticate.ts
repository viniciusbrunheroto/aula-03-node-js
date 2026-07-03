import z from 'zod'
import type {FastifyRequest, FastifyReply} from 'fastify'
import { makeAuthenticateUseCase } from '@/use-cases/factories/make-authenticate-use-case.js'
import { InvalidCredentialsError } from '@/use-cases/errors/invalid-credentials-error.js'

export async function authenticate(req: FastifyRequest, res: FastifyReply) {
  const authenticateBodySchema = z.object({
    email: z.email(),
    password: z.string().min(6)
  })

  const {email, password} = authenticateBodySchema.parse(req.body)

  try {
    const authenticateUseCase = makeAuthenticateUseCase()

    const { user } = await authenticateUseCase.execute({
      email,
      password
    })

    const token = await res.jwtSign({}, {
      sign: {
        sub: user.id,
      }
    })

    const refreshToken = await res.jwtSign({}, {
      sign: {
        sub: user.id,
        expiresIn: '7d',
      }
    })

    return res
      .setCookie('refreshToken', refreshToken, {
        path: '/',
        secure: true,
        sameSite: true,
        httpOnly: true,
      })
      .status(200).send({
        token,
      })

  } catch(err) {

    if (err instanceof InvalidCredentialsError) {
      return res.status(400).send({message: err.message})
    }

    throw err
  }
 

}