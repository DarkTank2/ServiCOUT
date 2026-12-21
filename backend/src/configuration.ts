import { Type, getValidator, defaultAppConfiguration } from '@feathersjs/typebox'
import type { Static } from '@feathersjs/typebox'

import { dataValidator } from './validators'
import { ServiceTypes } from './declarations'
import { RolesLiterals } from './services/roles/roles.shared'

type PublishMatrix = { [n in keyof ServiceTypes]: RolesLiterals }

export const configurationSchema = Type.Intersect([
  defaultAppConfiguration,
  Type.Object({
    host: Type.String(),
    port: Type.Number(),
    public: Type.String(),
    publishMatrix: Type.Unsafe<PublishMatrix>()
  })
])

export type ApplicationConfiguration = Static<typeof configurationSchema>

export const configurationValidator = getValidator(configurationSchema, dataValidator)
