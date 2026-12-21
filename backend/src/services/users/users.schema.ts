// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, virtual } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'
import { passwordHash } from '@feathersjs/authentication-local'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { UserService } from './users.class'
import { rolesSchema } from '../roles/roles.schema'
import { tenantSchema } from '../tenants/tenants.schema'
import { logger } from '../../logger'

// Main data model schema
export const userSchema = Type.Object(
  {
    id: Type.Number(),
    email: Type.String(),
    password: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    allowNameSharing: Type.Boolean({ default: false }),
    allowEmailSharing: Type.Boolean({ default: false }),
    roleId: Type.Optional(Type.Integer()),
    tenantId: Type.Integer(),
    role: Type.Ref(rolesSchema),
    tenant: Type.Ref(tenantSchema)
  },
  { $id: 'User', additionalProperties: false }
)
export type User = Static<typeof userSchema>
export const userValidator = getValidator(userSchema, dataValidator)
export const userResolver = resolve<User, HookContext<UserService>>({
  role: virtual(async (user, context) => {
    if (!user.roleId) {
      return undefined
    }
    return await context.app.service('roles').get(user.roleId, { requestId: context.params.requestId })
  }),
  tenant: virtual(async (user, context) => {
    return await context.app.service('tenants').get(user.tenantId, { requestId: context.params.requestId })
  })
})

export const userExternalResolver = resolve<User, HookContext<UserService>>({
  // The password should never be visible externally
  password: async () => undefined,
  email: (value, user, context) => {
    if (user.id === context.params.user?.id) {
      return value
    }
    if (user.allowEmailSharing) {
      return value
    }
    return undefined
  },
  firstName: (value, user, context) => {
    if (user.id === context.params.user?.id) {
      return value
    }
    if (user.allowNameSharing) {
      return value
    }
    return undefined
  },
  lastName: (value, user, context) => {
    if (user.id === context.params.user?.id) {
      return value
    }
    if (user.allowNameSharing) {
      return value
    }
    return undefined
  },
  // roleId: (value, user, context) => {
  //   if (user.id !== context.params.user?.id) {
  //     return undefined
  //   }
  //   return value
  // },
  // tenantId: (value, user, context) => {
  //   if (user.id !== context.params.user?.id) {
  //     return undefined
  //   }
  //   return value
  // },
  role: virtual(async (user, context) => {
    if (user.id !== context.params.user?.id) {
      return undefined
    }
    if (!user.roleId) {
      return undefined
    }
    return await context.app.service('roles').get(user.roleId, { requestId: context.params.requestId })
  }),
  tenant: virtual(async (user, context) => {
    if (user.id !== context.params.user?.id) {
      return undefined
    }
    return await context.app.service('tenants').get(user.tenantId, { requestId: context.params.requestId })
  })
})

// Schema for creating new entries
export const userDataSchema = Type.Pick(userSchema, ['email', 'password', 'roleId', 'tenantId'], {
  $id: 'UserData'
})
export type UserData = Static<typeof userDataSchema>
export const userDataValidator = getValidator(userDataSchema, dataValidator)
export const userDataResolver = resolve<User, HookContext<UserService>>({
  password: passwordHash({ strategy: 'local' })
})

// Schema for updating existing entries
export const userPatchSchema = Type.Partial(userSchema, {
  $id: 'UserPatch'
})
export type UserPatch = Static<typeof userPatchSchema>
export const userPatchValidator = getValidator(userPatchSchema, dataValidator)
export const userPatchResolver = resolve<User, HookContext<UserService>>({
  password: passwordHash({ strategy: 'local' })
})

// Schema for allowed query properties
export const userQueryProperties = Type.Pick(userSchema, ['id', 'email', 'tenantId', 'roleId'])
export const userQuerySchema = Type.Intersect(
  [
    querySyntax(userQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export type UserQuery = Static<typeof userQuerySchema>
export const userQueryValidator = getValidator(userQuerySchema, queryValidator)
export const userQueryResolver = resolve<UserQuery, HookContext<UserService>>({
  // If there is a user (e.g. with authentication), they are only allowed to see their own data
  id: async (value, user, context) => {
    // if (context.params.user) {
    //   return context.params.user.id
    // }

    return value
  }
})
