// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  temporaryAuthenticationDataValidator,
  temporaryAuthenticationPatchValidator,
  temporaryAuthenticationQueryValidator,
  temporaryAuthenticationResolver,
  temporaryAuthenticationExternalResolver,
  temporaryAuthenticationDataResolver,
  temporaryAuthenticationPatchResolver,
  temporaryAuthenticationQueryResolver
} from './temporary-authentication.schema'

import type { Application } from '../../declarations'
import { TemporaryAuthenticationService, getOptions } from './temporary-authentication.class'
import {
  temporaryAuthenticationPath,
  temporaryAuthenticationMethods
} from './temporary-authentication.shared'
import { crudAllowedDataByTenant, disableEvents, grantBasicAccess } from '../../hooks'

export * from './temporary-authentication.class'
export * from './temporary-authentication.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const temporaryAuthentication = (app: Application) => {
  // Register our service on the Feathers application
  app.use(temporaryAuthenticationPath, new TemporaryAuthenticationService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: temporaryAuthenticationMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(temporaryAuthenticationPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(temporaryAuthenticationExternalResolver),
        schemaHooks.resolveResult(temporaryAuthenticationResolver)
      ]
    },
    before: {
      all: [
        grantBasicAccess(),
        crudAllowedDataByTenant(),
        disableEvents(),
        schemaHooks.validateQuery(temporaryAuthenticationQueryValidator),
        schemaHooks.resolveQuery(temporaryAuthenticationQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(temporaryAuthenticationDataValidator),
        schemaHooks.resolveData(temporaryAuthenticationDataResolver)
      ],
      patch: [
        schemaHooks.validateData(temporaryAuthenticationPatchValidator),
        schemaHooks.resolveData(temporaryAuthenticationPatchResolver)
      ],
      remove: []
    },
    after: {
      all: []
    },
    error: {
      all: []
    }
  })
}

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [temporaryAuthenticationPath]: TemporaryAuthenticationService
  }
}
