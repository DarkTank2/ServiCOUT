// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#custom-services
import type { Id, NullableId, Params, ServiceInterface } from '@feathersjs/feathers'
import jsonwebtoken from 'jsonwebtoken'

import type { Application } from '../../declarations'
import type {
  TemporaryAuthentication,
  TemporaryAuthenticationData,
  TemporaryAuthenticationPatch,
  TemporaryAuthenticationQuery
} from './temporary-authentication.schema'
import { AuthenticationResult } from '@feathersjs/authentication/lib/core'
import { BadRequest } from '@feathersjs/errors'

export type {
  TemporaryAuthentication,
  TemporaryAuthenticationData,
  TemporaryAuthenticationPatch,
  TemporaryAuthenticationQuery
}

export interface TemporaryAuthenticationServiceOptions {
  app: Application
}

export interface TemporaryAuthenticationParams extends Params<TemporaryAuthenticationQuery> {}

// This is a skeleton for a custom service class. Remove or add the methods you need here
export class TemporaryAuthenticationService<
  ServiceParams extends TemporaryAuthenticationParams = TemporaryAuthenticationParams
> implements
    ServiceInterface<
      TemporaryAuthentication,
      TemporaryAuthenticationData,
      ServiceParams,
      TemporaryAuthenticationPatch
    >
{
  app: Application
  constructor(public options: TemporaryAuthenticationServiceOptions) {
    this.app = options.app
  }

  async find(_params?: ServiceParams): Promise<TemporaryAuthentication[]> {
    return []
  }

  async get(id: Id, _params?: ServiceParams): Promise<any> {
    return {
      id: 0,
      text: `A new message with ID: ${id}!`
    }
  }

  async create(data: TemporaryAuthenticationData, params?: ServiceParams): Promise<AuthenticationResult>
  async create(
    data: TemporaryAuthenticationData[],
    params?: ServiceParams
  ): Promise<AuthenticationResult[]>
  async create(
    data: TemporaryAuthenticationData | TemporaryAuthenticationData[],
    params?: ServiceParams
  ): Promise<AuthenticationResult | AuthenticationResult[]> {
    if (Array.isArray(data)) {
      throw new BadRequest('Creating multiple temporary authentication entries is not allowed.')
    }

    const authService = this.app.service('authentication')

    // const payload = await authService.getPayload(authResult, params)

    const accessToken = await authService.createAccessToken({ sub: params.user.id, tenantId: data.tenantId, type: 'temporary' }, { expiresIn: '30m' })

    return {
      accessToken,
      tenantId: data.tenantId,
      authentication: {
        payload: jsonwebtoken.decode(accessToken)
      }
    }
  }

  // This method has to be added to the 'methods' option to make it available to clients
  async update(
    id: NullableId,
    data: TemporaryAuthenticationData,
    _params?: ServiceParams
  ): Promise<any> {
    return {
      id: 0,
      ...data
    }
  }

  async patch(
    id: NullableId,
    data: TemporaryAuthenticationPatch,
    _params?: ServiceParams
  ): Promise<any> {
    return {
      id: 0,
      text: `Fallback for ${id}`,
      ...data
    }
  }

  async remove(id: NullableId, _params?: ServiceParams): Promise<any> {
    return {
      id: 0,
      text: 'removed'
    }
  }
}

export const getOptions = (app: Application) => {
  return { app }
}
