// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { OrderStatesService } from './order-states.class'

// Main data model schema
export const orderStatesSchema = Type.Object(
  {
    id: Type.Number(),
    text: Type.String()
  },
  { $id: 'OrderStates', additionalProperties: false }
)
export type OrderStates = Static<typeof orderStatesSchema>
export const orderStatesValidator = getValidator(orderStatesSchema, dataValidator)
export const orderStatesResolver = resolve<OrderStatesQuery, HookContext<OrderStatesService>>({})

export const orderStatesExternalResolver = resolve<OrderStates, HookContext<OrderStatesService>>({})

// Schema for creating new entries
export const orderStatesDataSchema = Type.Pick(orderStatesSchema, ['text'], {
  $id: 'OrderStatesData'
})
export type OrderStatesData = Static<typeof orderStatesDataSchema>
export const orderStatesDataValidator = getValidator(orderStatesDataSchema, dataValidator)
export const orderStatesDataResolver = resolve<OrderStatesData, HookContext<OrderStatesService>>({})

// Schema for updating existing entries
export const orderStatesPatchSchema = Type.Partial(orderStatesSchema, {
  $id: 'OrderStatesPatch'
})
export type OrderStatesPatch = Static<typeof orderStatesPatchSchema>
export const orderStatesPatchValidator = getValidator(orderStatesPatchSchema, dataValidator)
export const orderStatesPatchResolver = resolve<OrderStatesPatch, HookContext<OrderStatesService>>({})

// Schema for allowed query properties
export const orderStatesQueryProperties = Type.Pick(orderStatesSchema, ['id', 'text'])
export const orderStatesQuerySchema = Type.Intersect(
  [
    querySyntax(orderStatesQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export type OrderStatesQuery = Static<typeof orderStatesQuerySchema>
export const orderStatesQueryValidator = getValidator(orderStatesQuerySchema, queryValidator)
export const orderStatesQueryResolver = resolve<OrderStatesQuery, HookContext<OrderStatesService>>({})
