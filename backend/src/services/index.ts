import { orderStates } from './order-states/order-states'
import { menusHaveItems } from './menus-have-items/menus-have-items'
import { menus } from './menus/menus'
import { temporaryAuthentication } from './temporary-authentication/temporary-authentication'
import { dataLogs } from './data-logs/data-logs'
import { orders } from './orders/orders'
import { roles } from './roles/roles'
import { orderedItems } from './ordered-items/ordered-items'
import { itemsHaveOptions } from './items-have-options/items-have-options'
import { tenant } from './tenants/tenants'
import { orderedItemHasOption } from './ordered-items-have-options/ordered-items-have-options'
import { option } from './options/options'
import { tables } from './tables/tables'
import { categories } from './categories/categories'
import { items } from './items/items'
import { flavours } from './flavours/flavours'
import { sizes } from './sizes/sizes'
import { baseItems } from './base-items/base-items'
import { users } from './users/users'
// For more information about this file see https://dove.feathersjs.com/guides/cli/application.html#configure-functions
import type { Application } from '../declarations'

export const services = (app: Application) => {
  app.configure(orderStates)
  app.configure(menusHaveItems)
  app.configure(menus)
  app.configure(temporaryAuthentication)
  app.configure(dataLogs)
  app.configure(orders)
  app.configure(roles)
  app.configure(orderedItems)
  app.configure(itemsHaveOptions)
  app.configure(tenant)
  app.configure(orderedItemHasOption)
  app.configure(option)
  app.configure(tables)
  app.configure(categories)
  app.configure(items)
  app.configure(flavours)
  app.configure(sizes)
  app.configure(baseItems)
  app.configure(users)
  // All services will be registered here
}
