import nock from 'nock'
import { config } from '../../server/config'
import { manageUsersApiClientBuilder } from '../../server/data/manageUsersApi/manageUsersApiClient'

describe('manageUsersApiClient', () => {
  const token = 'token'

  afterEach(() => {
    nock.cleanAll()
  })

  it('propagates sanitised errors from getUsersByUsername when API returns 404', async () => {
    nock(config.apis.manageUsersApi.url).post('/prisonusers/find-by-usernames').reply(404, {})

    const client = manageUsersApiClientBuilder(token)

    await expect(client.getUsersByUsername(['user1'])).rejects.toMatchObject({
      status: 404,
      type: 'response',
    })
  })
})
