// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { TemporaryAuthenticationService } from './temporary-authentication.class'

// Main data model schema
export const temporaryAuthenticationSchema = Type.Object(
  {
    tenantId: Type.Optional(Type.Number())
    
  },
  { $id: 'TemporaryAuthentication', additionalProperties: false }
)
export type TemporaryAuthentication = Static<typeof temporaryAuthenticationSchema>
export const temporaryAuthenticationValidator = getValidator(temporaryAuthenticationSchema, dataValidator)
export const temporaryAuthenticationResolver = resolve<
  TemporaryAuthenticationQuery,
  HookContext<TemporaryAuthenticationService>
>({})

export const temporaryAuthenticationExternalResolver = resolve<
  TemporaryAuthentication,
  HookContext<TemporaryAuthenticationService>
>({})

// Schema for creating new entries
export const temporaryAuthenticationDataSchema = Type.Pick(temporaryAuthenticationSchema, ['tenantId'], {
  $id: 'TemporaryAuthenticationData'
})
export type TemporaryAuthenticationData = Static<typeof temporaryAuthenticationDataSchema>
export const temporaryAuthenticationDataValidator = getValidator(
  temporaryAuthenticationDataSchema,
  dataValidator
)
export const temporaryAuthenticationDataResolver = resolve<
  TemporaryAuthenticationData,
  HookContext<TemporaryAuthenticationService>
>({})

// Schema for updating existing entries
export const temporaryAuthenticationPatchSchema = Type.Partial(temporaryAuthenticationSchema, {
  $id: 'TemporaryAuthenticationPatch'
})
export type TemporaryAuthenticationPatch = Static<typeof temporaryAuthenticationPatchSchema>
export const temporaryAuthenticationPatchValidator = getValidator(
  temporaryAuthenticationPatchSchema,
  dataValidator
)
export const temporaryAuthenticationPatchResolver = resolve<
  TemporaryAuthenticationPatch,
  HookContext<TemporaryAuthenticationService>
>({})

// Schema for allowed query properties
export const temporaryAuthenticationQueryProperties = Type.Pick(temporaryAuthenticationSchema, ['tenantId'])
export const temporaryAuthenticationQuerySchema = Type.Intersect(
  [
    querySyntax(temporaryAuthenticationQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export type TemporaryAuthenticationQuery = Static<typeof temporaryAuthenticationQuerySchema>
export const temporaryAuthenticationQueryValidator = getValidator(
  temporaryAuthenticationQuerySchema,
  queryValidator
)
export const temporaryAuthenticationQueryResolver = resolve<
  TemporaryAuthenticationQuery,
  HookContext<TemporaryAuthenticationService>
>({})
