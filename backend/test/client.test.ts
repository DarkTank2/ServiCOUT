// For more information about this file see https://dove.feathersjs.com/guides/cli/client.test.html
import assert from 'assert'
import axios from 'axios'

import rest from '@feathersjs/rest-client'
import { app } from '../src/app'
import { createClient } from '../src/client'
import { authenticateAsMainTenantAdmin, authenticateAsSubtenantAdmin, parentTenantUser, subTenant, subtenantAdminUser } from './helpers'

import { categoryClientTests } from './services/categories/client'
import { tenantClientTests } from './services/tenants/client'

const port = app.get('port')
const appUrl = `http://${app.get('host')}:${port}`

describe('application client tests', () => {
  const client = createClient(rest(appUrl).axios(axios))

  before(async () => {
    await app.listen(port)
  })

  after(async () => {
    await app.teardown()
  })

  it('initialized the client', () => {
    assert.ok(client)
  })

  it('creates and authenticates a user with email and password', async () => {
    const { user, accessToken } = await authenticateAsMainTenantAdmin(client)

    assert.ok(accessToken, 'Created access token for user')
    assert.ok(user, 'Includes user in authentication data')
    assert.strictEqual(user.password, undefined, 'Password is hidden to clients')

    await client.logout()
  })

  it('create subtenant', async () => {
    await authenticateAsMainTenantAdmin(client)
    let newSubTenant = await client.service('tenants').create(subTenant)
    assert.ok(newSubTenant, 'Created new subtenant')
  })
  
  it('create user for subtenant', async () => {
    await authenticateAsMainTenantAdmin(client)

    let newSubtenantAdminUser = await client.service('users').create(subtenantAdminUser)
    assert.ok(newSubtenantAdminUser, 'Created new user for subtenant')
  })

  it('create user for parent tenant', async () => {
    await authenticateAsSubtenantAdmin(client)

    try {
      await client.service('users').create(parentTenantUser)
      assert.fail('should never get here')
    } catch (error: any) {
      assert.strictEqual(error.code, 403)
      assert.strictEqual(error.className, 'forbidden')
    }
  })

  tenantClientTests.forEach(test => {
    it(test.name, test.cb(client))
  })

  categoryClientTests.forEach(test => {
    it(test.name, test.cb(client))
  })
})
