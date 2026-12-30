// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { KnexService } from '@feathersjs/knex'
import type { KnexAdapterParams, KnexAdapterOptions } from '@feathersjs/knex'

import type { Application } from '../../declarations'
import type { OrderStates, OrderStatesData, OrderStatesPatch, OrderStatesQuery } from './order-states.schema'

export type { OrderStates, OrderStatesData, OrderStatesPatch, OrderStatesQuery }

export interface OrderStatesParams extends KnexAdapterParams<OrderStatesQuery> {}

// By default calls the standard Knex adapter service methods but can be customized with your own functionality.
export class OrderStatesService<ServiceParams extends Params = OrderStatesParams> extends KnexService<
  OrderStates,
  OrderStatesData,
  OrderStatesParams,
  OrderStatesPatch
> {}

export const getOptions = (app: Application): KnexAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('postgresqlClient'),
    name: 'order-states'
  }
}
