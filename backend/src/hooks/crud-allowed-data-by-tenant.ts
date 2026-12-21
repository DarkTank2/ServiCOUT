import { NotAuthenticated, BadRequest, Forbidden, NotFound } from "@feathersjs/errors"
import { HookContext } from "../declarations"
import { logger } from "../logger"
import { getAllChildTenants } from "../helpers"

export const crudAllowedDataByTenant = () => {
    return async (context: HookContext) => {
        if (!['create', 'update', 'patch', 'remove'].includes(context.method)) {
            logger.warn(`crudAllowedDataByTenant hook is only applicable for create, update, patch and remove methods. Current method: ${context.method}`)
            logger.warn(`Skipping execution of crudAllowedDataByTenant hook for ${context.path}.${context.method}`)
            return
        }
        // in case of internal call, tenant base data access must be handled by calling operator
        if (!context.params.provider) return
        logger.debug(`${''.padEnd(9, ' ')}[${context.params.requestId}] Adding TenantID-Filter to request of ressource: ${context.path}.${context.method}`)
        if (!context.params.user) {
            throw new NotAuthenticated('User not authenticated')
        }
        const { id: ownTenantId } = context.params.user.tenant
        const allAllowedChildTenants = await getAllChildTenants(ownTenantId, context)
        const allAllowedTenantIds = new Set([ownTenantId, ...allAllowedChildTenants.map(({ id }) => id)])

        if (context.method === 'create') {
            if (!context.data) {
                throw new BadRequest('Empty Create-request')
            }
            if (!context.data.tenantId) {
                throw new BadRequest('Missing tenantId in Create-request')
            }
            if (!allAllowedTenantIds.has(context.data.tenantId)) {
                throw new Forbidden('User is not allowed to create data for this tenant!')
            }
            return
        }

        if (!context.id) {
            throw new BadRequest(`Cannot ${context.path}.${context.method} without an id`)
        }

        // the user must both be allowed to modify the current data AND must be allowed to modify the data of the target tenant
        // so first get the original data to check if the user is allowed to modify it, then check if the target tenant is allowed for this user
        const originalData = await context.service.get(context.id, { query: context.params.query, requestId: context.params.requestId })
        if (!originalData || originalData.length === 0) {
            throw new NotFound(`Ressource not found!`)
        }
        if (!allAllowedTenantIds.has(originalData.tenantId)) {
            throw new Forbidden('Access denied!')
        }
        if (context.data.tenantId && !allAllowedTenantIds.has(context.data.tenantId)) {
            throw new Forbidden('Access denied!')
        }
        if (!context.data.tenantId) {
            context.data.tenantId = context.params.user.tenantId
        }
    }
}