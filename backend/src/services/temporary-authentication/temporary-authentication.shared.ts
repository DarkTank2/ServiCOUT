// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  TemporaryAuthentication,
  TemporaryAuthenticationData,
  TemporaryAuthenticationPatch,
  TemporaryAuthenticationQuery,
  TemporaryAuthenticationService
} from './temporary-authentication.class'

export type {
  TemporaryAuthentication,
  TemporaryAuthenticationData,
  TemporaryAuthenticationPatch,
  TemporaryAuthenticationQuery
}

export type TemporaryAuthenticationClientService = Pick<
  TemporaryAuthenticationService<Params<TemporaryAuthenticationQuery>>,
  (typeof temporaryAuthenticationMethods)[number]
>

export const temporaryAuthenticationPath = 'temporary-authentication'

export const temporaryAuthenticationMethods: Array<keyof TemporaryAuthenticationService> = [
  'find',
  'get',
  'create',
  'patch',
  'remove'
]

export const temporaryAuthenticationClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(temporaryAuthenticationPath, connection.service(temporaryAuthenticationPath), {
    methods: temporaryAuthenticationMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [temporaryAuthenticationPath]: TemporaryAuthenticationClientService
  }
}
