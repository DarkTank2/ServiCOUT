// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  menusHaveItemsDataValidator,
  menusHaveItemsPatchValidator,
  menusHaveItemsQueryValidator,
  menusHaveItemsResolver,
  menusHaveItemsExternalResolver,
  menusHaveItemsDataResolver,
  menusHaveItemsPatchResolver,
  menusHaveItemsQueryResolver
} from './menus-have-items.schema'

import type { Application } from '../../declarations'
import { MenusHaveItemsService, getOptions } from './menus-have-items.class'
import { menusHaveItemsPath, menusHaveItemsMethods } from './menus-have-items.shared'
import { grantBasicAccess, logDataChanges } from '../../hooks'

export * from './menus-have-items.class'
export * from './menus-have-items.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const menusHaveItems = (app: Application) => {
  // Register our service on the Feathers application
  app.use(menusHaveItemsPath, new MenusHaveItemsService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: menusHaveItemsMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(menusHaveItemsPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(menusHaveItemsExternalResolver),
        schemaHooks.resolveResult(menusHaveItemsResolver)
      ],
      create: [logDataChanges()],
      patch: [logDataChanges()],
      remove: [logDataChanges()]
      
    },
    before: {
      all: [
        grantBasicAccess(),
        schemaHooks.validateQuery(menusHaveItemsQueryValidator),
        schemaHooks.resolveQuery(menusHaveItemsQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(menusHaveItemsDataValidator),
        schemaHooks.resolveData(menusHaveItemsDataResolver)
      ],
      patch: [
        schemaHooks.validateData(menusHaveItemsPatchValidator),
        schemaHooks.resolveData(menusHaveItemsPatchResolver)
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

  let publishMatrix = app.get('publishMatrix')
        publishMatrix[menusHaveItemsPath] = 'user'
        app.set('publishMatrix', publishMatrix)
}

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [menusHaveItemsPath]: MenusHaveItemsService
  }
}
