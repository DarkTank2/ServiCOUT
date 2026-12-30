// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  menusDataValidator,
  menusPatchValidator,
  menusQueryValidator,
  menusResolver,
  menusExternalResolver,
  menusDataResolver,
  menusPatchResolver,
  menusQueryResolver
} from './menus.schema'

import type { Application } from '../../declarations'
import { MenusService, getOptions } from './menus.class'
import { menusPath, menusMethods } from './menus.shared'

import { grantBasicAccess, logDataChanges, queryAllowedDataByTenant } from '../../hooks'

export * from './menus.class'
export * from './menus.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const menus = (app: Application) => {
  // Register our service on the Feathers application
  app.use(menusPath, new MenusService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: menusMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(menusPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(menusExternalResolver),
        schemaHooks.resolveResult(menusResolver)
      ],
      create: [logDataChanges()],
      patch: [logDataChanges()],
      remove: [logDataChanges()]
    },
    before: {
      all: [grantBasicAccess(), schemaHooks.validateQuery(menusQueryValidator), schemaHooks.resolveQuery(menusQueryResolver)],
      find: [queryAllowedDataByTenant()],
      get: [queryAllowedDataByTenant()],
      create: [schemaHooks.validateData(menusDataValidator), schemaHooks.resolveData(menusDataResolver)],
      patch: [schemaHooks.validateData(menusPatchValidator), schemaHooks.resolveData(menusPatchResolver)],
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
      publishMatrix[menusPath] = 'user'
      app.set('publishMatrix', publishMatrix)
}

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [menusPath]: MenusService
  }
}
