// For more information about this file see https://dove.feathersjs.com/guides/cli/client.html
import { feathers } from '@feathersjs/feathers'
import type { TransportConnection, Application } from '@feathersjs/feathers'
import authenticationClient from '@feathersjs/authentication-client'
import type { AuthenticationClientOptions } from '@feathersjs/authentication-client'

import { orderStatesClient } from './services/order-states/order-states.shared'
export type {
  OrderStates,
  OrderStatesData,
  OrderStatesQuery,
  OrderStatesPatch
} from './services/order-states/order-states.shared'

import { menusHaveItemsClient } from './services/menus-have-items/menus-have-items.shared'
export type {
  MenusHaveItems,
  MenusHaveItemsData,
  MenusHaveItemsQuery,
  MenusHaveItemsPatch
} from './services/menus-have-items/menus-have-items.shared'

import { menusClient } from './services/menus/menus.shared'
export type { Menus, MenusData, MenusQuery, MenusPatch } from './services/menus/menus.shared'

import { temporaryAuthenticationClient } from './services/temporary-authentication/temporary-authentication.shared'
export type {
  TemporaryAuthentication,
  TemporaryAuthenticationData,
  TemporaryAuthenticationQuery,
  TemporaryAuthenticationPatch
} from './services/temporary-authentication/temporary-authentication.shared'

import { dataLogsClient } from './services/data-logs/data-logs.shared'
export type {
  DataLogs,
  DataLogsData,
  DataLogsQuery,
  DataLogsPatch
} from './services/data-logs/data-logs.shared'

import { ordersClient } from './services/orders/orders.shared'
export type { Orders, OrdersData, OrdersQuery, OrdersPatch } from './services/orders/orders.shared'

import { rolesClient } from './services/roles/roles.shared'
export type { Roles, RolesData, RolesQuery, RolesPatch } from './services/roles/roles.shared'

import { orderedItemsClient } from './services/ordered-items/ordered-items.shared'
export type {
  OrderedItems,
  OrderedItemsData,
  OrderedItemsQuery,
  OrderedItemsPatch
} from './services/ordered-items/ordered-items.shared'

import { itemsHaveOptionsClient } from './services/items-have-options/items-have-options.shared'
export type {
  ItemsHaveOptions,
  ItemsHaveOptionsData,
  ItemsHaveOptionsQuery,
  ItemsHaveOptionsPatch
} from './services/items-have-options/items-have-options.shared'

import { tenantClient } from './services/tenants/tenants.shared'
export type { Tenant, TenantData, TenantQuery, TenantPatch } from './services/tenants/tenants.shared'

import { orderedItemHasOptionClient } from './services/ordered-items-have-options/ordered-items-have-options.shared'
export type {
  OrderedItemHasOption,
  OrderedItemHasOptionData,
  OrderedItemHasOptionQuery,
  OrderedItemHasOptionPatch
} from './services/ordered-items-have-options/ordered-items-have-options.shared'

import { optionClient } from './services/options/options.shared'
export type { Option, OptionData, OptionQuery, OptionPatch } from './services/options/options.shared'

import { tablesClient } from './services/tables/tables.shared'
export type { Tables, TablesData, TablesQuery, TablesPatch } from './services/tables/tables.shared'

import { categoriesClient } from './services/categories/categories.shared'
export type {
  Categories,
  CategoriesData,
  CategoriesQuery,
  CategoriesPatch
} from './services/categories/categories.shared'

import { itemsClient } from './services/items/items.shared'
export type { Items, ItemsData, ItemsQuery, ItemsPatch } from './services/items/items.shared'

import { flavoursClient } from './services/flavours/flavours.shared'
export type {
  Flavours,
  FlavoursData,
  FlavoursQuery,
  FlavoursPatch
} from './services/flavours/flavours.shared'

import { sizesClient } from './services/sizes/sizes.shared'
export type { Sizes, SizesData, SizesQuery, SizesPatch } from './services/sizes/sizes.shared'

import { baseItemsClient } from './services/base-items/base-items.shared'
export type {
  BaseItems,
  BaseItemsData,
  BaseItemsQuery,
  BaseItemsPatch
} from './services/base-items/base-items.shared'

import { userClient } from './services/users/users.shared'
export type { User, UserData, UserQuery, UserPatch } from './services/users/users.shared'

export interface Configuration {
  connection: TransportConnection<ServiceTypes>
}

export interface ServiceTypes {}

export type ClientApplication = Application<ServiceTypes, Configuration>

/**
 * Returns a typed client for the backend app.
 *
 * @param connection The REST or Socket.io Feathers client connection
 * @param authenticationOptions Additional settings for the authentication client
 * @see https://dove.feathersjs.com/api/client.html
 * @returns The Feathers client application
 */
export const createClient = <Configuration = any,>(
  connection: TransportConnection<ServiceTypes>,
  authenticationOptions: Partial<AuthenticationClientOptions> = {}
) => {
  const client: ClientApplication = feathers()

  client.configure(connection)
  client.configure(authenticationClient(authenticationOptions))
  client.set('connection', connection)

  client.configure(userClient)
  client.configure(baseItemsClient)
  client.configure(sizesClient)
  client.configure(flavoursClient)
  client.configure(itemsClient)
  client.configure(categoriesClient)
  client.configure(tablesClient)
  client.configure(optionClient)
  client.configure(orderedItemHasOptionClient)
  client.configure(tenantClient)
  client.configure(itemsHaveOptionsClient)
  client.configure(orderedItemsClient)
  client.configure(rolesClient)
  client.configure(ordersClient)
  client.configure(dataLogsClient)
  client.configure(temporaryAuthenticationClient)
  client.configure(menusClient)
  client.configure(menusHaveItemsClient)
  client.configure(orderStatesClient)
  return client
}
