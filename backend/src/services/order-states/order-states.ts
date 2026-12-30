// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  orderStatesDataValidator,
  orderStatesPatchValidator,
  orderStatesQueryValidator,
  orderStatesResolver,
  orderStatesExternalResolver,
  orderStatesDataResolver,
  orderStatesPatchResolver,
  orderStatesQueryResolver
} from './order-states.schema'

import type { Application } from '../../declarations'
import { OrderStatesService, getOptions } from './order-states.class'
import { orderStatesPath, orderStatesMethods } from './order-states.shared'

export * from './order-states.class'
export * from './order-states.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const orderStates = (app: Application) => {
  // Register our service on the Feathers application
  app.use(orderStatesPath, new OrderStatesService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: orderStatesMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(orderStatesPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(orderStatesExternalResolver),
        schemaHooks.resolveResult(orderStatesResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(orderStatesQueryValidator),
        schemaHooks.resolveQuery(orderStatesQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(orderStatesDataValidator),
        schemaHooks.resolveData(orderStatesDataResolver)
      ],
      patch: [
        schemaHooks.validateData(orderStatesPatchValidator),
        schemaHooks.resolveData(orderStatesPatchResolver)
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
    [orderStatesPath]: OrderStatesService
  }
}
