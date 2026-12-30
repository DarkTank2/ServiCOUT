// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { MenusService } from './menus.class'

// Main data model schema
export const menusSchema = Type.Object(
  {
    id: Type.Number(),
    name: Type.String(),
    discount: Type.Number(),
    isActive: Type.Boolean(),
    tenantId: Type.Number()
  },
  { $id: 'Menus', additionalProperties: false }
)
export type Menus = Static<typeof menusSchema>
export const menusValidator = getValidator(menusSchema, dataValidator)
export const menusResolver = resolve<MenusQuery, HookContext<MenusService>>({})

export const menusExternalResolver = resolve<Menus, HookContext<MenusService>>({})

// Schema for creating new entries
export const menusDataSchema = Type.Pick(menusSchema, ['name', 'discount', 'isActive', 'tenantId'], {
  $id: 'MenusData'
})
export type MenusData = Static<typeof menusDataSchema>
export const menusDataValidator = getValidator(menusDataSchema, dataValidator)
export const menusDataResolver = resolve<MenusData, HookContext<MenusService>>({})

// Schema for updating existing entries
export const menusPatchSchema = Type.Partial(menusSchema, {
  $id: 'MenusPatch'
})
export type MenusPatch = Static<typeof menusPatchSchema>
export const menusPatchValidator = getValidator(menusPatchSchema, dataValidator)
export const menusPatchResolver = resolve<MenusPatch, HookContext<MenusService>>({})

// Schema for allowed query properties
export const menusQueryProperties = Type.Pick(menusSchema, ['id', 'isActive', 'tenantId'])
export const menusQuerySchema = Type.Intersect(
  [
    querySyntax(menusQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export type MenusQuery = Static<typeof menusQuerySchema>
export const menusQueryValidator = getValidator(menusQuerySchema, queryValidator)
export const menusQueryResolver = resolve<MenusQuery, HookContext<MenusService>>({})
