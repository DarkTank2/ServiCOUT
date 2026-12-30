// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { KnexService } from '@feathersjs/knex'
import type { KnexAdapterParams, KnexAdapterOptions } from '@feathersjs/knex'

import type { Application } from '../../declarations'
import type {
  MenusHaveItems,
  MenusHaveItemsData,
  MenusHaveItemsPatch,
  MenusHaveItemsQuery
} from './menus-have-items.schema'

export type { MenusHaveItems, MenusHaveItemsData, MenusHaveItemsPatch, MenusHaveItemsQuery }

export interface MenusHaveItemsParams extends KnexAdapterParams<MenusHaveItemsQuery> {}

// By default calls the standard Knex adapter service methods but can be customized with your own functionality.
export class MenusHaveItemsService<ServiceParams extends Params = MenusHaveItemsParams> extends KnexService<
  MenusHaveItems,
  MenusHaveItemsData,
  MenusHaveItemsParams,
  MenusHaveItemsPatch
> {}

export const getOptions = (app: Application): KnexAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('postgresqlClient'),
    name: 'menus-have-items'
  }
}
