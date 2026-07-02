import { expect, describe, it, beforeEach} from 'vitest'
import { InMemoryGymsRepository } from '../repositories/in-memory/in-memory-gyms-repository.js'
import { FetchNearbyGymsUseCase } from './fetch-nearby-gyms.js'


let gymsRepository: InMemoryGymsRepository
let sut: FetchNearbyGymsUseCase

describe('Fetch Nearby Gymn Use Case', () => {
  beforeEach(async () => {
    gymsRepository = new InMemoryGymsRepository()
    sut = new FetchNearbyGymsUseCase(gymsRepository)
  })
  
  it('should be able to fetch nearby gyms', async () => {  

    await gymsRepository.create({
      title: 'Near Gym',
      description: null,
      phone: null,
      latitude: -22.7422412,
      longitude: -47.6352641,
    })

    await gymsRepository.create({
      title: 'Far Gym',
      description: null,
      phone: null,
      latitude: -22.5418212,
      longitude: -47.9231322,
    })

    const { gyms } = await sut.execute({
      userLatitude: -22.7422412,
      userLongitude: -47.6352641,
    })

    expect(gyms).toHaveLength(1)
    expect(gyms).toEqual([
      expect.objectContaining({title: 'Near Gym'}),    
    ])
  })
})

