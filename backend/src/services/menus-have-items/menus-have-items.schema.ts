// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { MenusHaveItemsService } from './menus-have-items.class'

// Main data model schema
export const menusHaveItemsSchema = Type.Object(
  {
    id: Type.Number(),
    quantity: Type.Number(),
    menuId: Type.Number(),
    itemId: Type.Number()
  },
  { $id: 'MenusHaveItems', additionalProperties: false }
)
export type MenusHaveItems = Static<typeof menusHaveItemsSchema>
export const menusHaveItemsValidator = getValidator(menusHaveItemsSchema, dataValidator)
export const menusHaveItemsResolver = resolve<MenusHaveItemsQuery, HookContext<MenusHaveItemsService>>({})

export const menusHaveItemsExternalResolver = resolve<MenusHaveItems, HookContext<MenusHaveItemsService>>({})

// Schema for creating new entries
export const menusHaveItemsDataSchema = Type.Pick(menusHaveItemsSchema, ['menuId', 'itemId', 'quantity'], {
  $id: 'MenusHaveItemsData'
})
export type MenusHaveItemsData = Static<typeof menusHaveItemsDataSchema>
export const menusHaveItemsDataValidator = getValidator(menusHaveItemsDataSchema, dataValidator)
export const menusHaveItemsDataResolver = resolve<MenusHaveItemsData, HookContext<MenusHaveItemsService>>({})

// Schema for updating existing entries
export const menusHaveItemsPatchSchema = Type.Partial(menusHaveItemsSchema, {
  $id: 'MenusHaveItemsPatch'
})
export type MenusHaveItemsPatch = Static<typeof menusHaveItemsPatchSchema>
export const menusHaveItemsPatchValidator = getValidator(menusHaveItemsPatchSchema, dataValidator)
export const menusHaveItemsPatchResolver = resolve<MenusHaveItemsPatch, HookContext<MenusHaveItemsService>>(
  {}
)

// Schema for allowed query properties
export const menusHaveItemsQueryProperties = Type.Pick(menusHaveItemsSchema, ['id', 'menuId', 'itemId'])
export const menusHaveItemsQuerySchema = Type.Intersect(
  [
    querySyntax(menusHaveItemsQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export type MenusHaveItemsQuery = Static<typeof menusHaveItemsQuerySchema>
export const menusHaveItemsQueryValidator = getValidator(menusHaveItemsQuerySchema, queryValidator)
export const menusHaveItemsQueryResolver = resolve<MenusHaveItemsQuery, HookContext<MenusHaveItemsService>>(
  {}
)
