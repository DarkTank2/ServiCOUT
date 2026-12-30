// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  MenusHaveItems,
  MenusHaveItemsData,
  MenusHaveItemsPatch,
  MenusHaveItemsQuery,
  MenusHaveItemsService
} from './menus-have-items.class'

export type { MenusHaveItems, MenusHaveItemsData, MenusHaveItemsPatch, MenusHaveItemsQuery }

export type MenusHaveItemsClientService = Pick<
  MenusHaveItemsService<Params<MenusHaveItemsQuery>>,
  (typeof menusHaveItemsMethods)[number]
>

export const menusHaveItemsPath = 'menus-have-items'

export const menusHaveItemsMethods: Array<keyof MenusHaveItemsService> = [
  'find',
  'get',
  'create',
  'patch',
  'remove'
]

export const menusHaveItemsClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(menusHaveItemsPath, connection.service(menusHaveItemsPath), {
    methods: menusHaveItemsMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [menusHaveItemsPath]: MenusHaveItemsClientService
  }
}
