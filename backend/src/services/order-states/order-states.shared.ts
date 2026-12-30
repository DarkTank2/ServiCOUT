// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type {
  OrderStates,
  OrderStatesData,
  OrderStatesPatch,
  OrderStatesQuery,
  OrderStatesService
} from './order-states.class'

export type { OrderStates, OrderStatesData, OrderStatesPatch, OrderStatesQuery }

export type OrderStatesClientService = Pick<
  OrderStatesService<Params<OrderStatesQuery>>,
  (typeof orderStatesMethods)[number]
>

export const orderStatesPath = 'order-states'

export const orderStatesMethods: Array<keyof OrderStatesService> = [
  'find',
  'get',
  'create',
  'patch',
  'remove'
]

export const orderStatesClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(orderStatesPath, connection.service(orderStatesPath), {
    methods: orderStatesMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [orderStatesPath]: OrderStatesClientService
  }
}
