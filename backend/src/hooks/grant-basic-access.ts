import { Forbidden } from '@feathersjs/errors'
import type { HookContext } from '../declarations'
import type { Roles } from '../client'
import { logger } from '../logger'
import { ServiceTypes } from '../client'
import { RolesLiterals } from '../services/roles/roles.shared'

type ServiceMethods = 'find' | 'get' | 'create' | 'patch' | 'remove'
type AuthorizationMatrix = {
    [n in keyof ServiceTypes]: {
        [m in ServiceMethods]: Array<RolesLiterals>
    }
}
const [tenantAdmin, admin, stationary, user]: Array<RolesLiterals> = ['tenant-admin', 'admin', 'stationary', 'user']
const authorizationMatrix: AuthorizationMatrix = {
    'base-items': {
        find: [tenantAdmin, admin, stationary, user],
        get: [tenantAdmin, admin, stationary, user],
        create: [tenantAdmin, admin],
        patch: [tenantAdmin, admin, stationary],
        remove: [tenantAdmin, admin]
    },
    'data-logs': {
        'find': [tenantAdmin, admin],
        'get': [tenantAdmin, admin],
        'create': [tenantAdmin, admin, stationary, user],
        'patch': [tenantAdmin,],
        'remove': [tenantAdmin,]
    },
    orders: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary, user],
        'patch': [tenantAdmin, admin, stationary, user],
        'remove': [tenantAdmin, admin, stationary, user]
    },
    roles: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin],
        'patch': [tenantAdmin],
        'remove': [tenantAdmin]
    },
    'ordered-items': {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary, user],
        'patch': [tenantAdmin, admin, stationary, user],
        'remove': [tenantAdmin, admin, stationary, user]
    },
    'items-have-options': {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary],
        'patch': [tenantAdmin, admin, stationary],
        'remove': [tenantAdmin, admin, stationary]
    },
    tenants: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin],
        'patch': [tenantAdmin],
        'remove': [tenantAdmin]
    },
    'ordered-items-have-options': {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary, user],
        'patch': [tenantAdmin, admin, stationary, user],
        'remove': [tenantAdmin, admin, stationary, user]
    },
    options: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin],
        'patch': [tenantAdmin, admin],
        'remove': [tenantAdmin, admin]
    },
    tables: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin],
        'patch': [tenantAdmin, admin],
        'remove': [tenantAdmin, admin]
    },
    categories: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary],
        'patch': [tenantAdmin, admin, stationary],
        'remove': [tenantAdmin, admin, stationary]
    },
    items: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary],
        'patch': [tenantAdmin, admin, stationary],
        'remove': [tenantAdmin, admin, stationary]
    },
    flavours: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary],
        'patch': [tenantAdmin, admin, stationary],
        'remove': [tenantAdmin, admin]
    },
    sizes: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin, stationary],
        'patch': [tenantAdmin, admin, stationary],
        'remove': [tenantAdmin, admin]
    },
    users: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin],
        'patch': [tenantAdmin, admin, stationary, user],
        'remove': [tenantAdmin, admin]
    },
    'temporary-authentication': {
        'find': [],
        'get': [],
        'create': [tenantAdmin, admin],
        'patch': [],
        'remove': []
    },
    'menus-have-items': {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin],
        'patch': [tenantAdmin, admin],
        'remove': [tenantAdmin, admin]
    },
    menus: {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin],
        'patch': [tenantAdmin, admin],
        'remove': [tenantAdmin, admin]
    },
    'order-states': {
        'find': [tenantAdmin, admin, stationary, user],
        'get': [tenantAdmin, admin, stationary, user],
        'create': [tenantAdmin, admin],
        'patch': [tenantAdmin, admin],
        'remove': [tenantAdmin, admin]
    }
}

export const grantBasicAccess = () => {
    return async (context: HookContext) => {
        if (!context.params.provider) {
            // internal calls are allowed by default, the calling service must handle access-rights itself
            return
        }
        logger.debug(`${''.padEnd(9, ' ')}[${context.params.requestId}] Checking basic access-rights for ressource: "${context.path}.${context.method}"`)
        let role = context.params.user.role as Roles
        let path = context.path
        let method = context.method as ServiceMethods
        let allowedRoles = authorizationMatrix[path][method]
        if (!allowedRoles) {
            logger.info(`No access-rights defined for ressource "${context.method}/${context.path}"!`)
            throw new Forbidden(`Not authorized to access this ressource!`)
        }
        if (!allowedRoles.includes(role.name)) {
            logger.info(`User "${context.params.user.id}/${context.params.user.email}" cannot access ressource "${context.method}/${context.path}" due to missing access-rights!`)
            throw new Forbidden(`Not authorized to access this ressource!`)
        }
        // on normal ressource, temporary token is forbidden
        if (context.params.authentication.payload.type === 'temporary' && !(context.path === 'users' && context.method === 'create')) {
            logger.info(`Ressource "${context.method}/${context.path}" cannot be accessed with temporary token (from user "${context.params.user.id}")!`)
            throw new Forbidden(`Not authorized to access this ressource!`)
        }
        // only on user-creation it is allowed
    }
}