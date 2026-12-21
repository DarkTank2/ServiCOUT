import { Forbidden, GeneralError, NotAuthenticated } from "@feathersjs/errors"
import { HookContext } from "../declarations"
import { logger } from "../logger"
import { getAllChildTenants } from "../helpers"

export const queryAllowedDataByTenant = (queryKey = 'tenantId') => { 
    return async (context: HookContext) => {
        if (['create'].includes(context.method)) {
            logger.warn(`queryAllowedDataByTenant hook is not applicable for create method. Current method: ${context.method}`)
            logger.warn(`Skipping execution of queryAllowedDataByTenant hook for ${context.path}.${context.method}`)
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
        const allAllowedTenantIds = [ownTenantId, ...allAllowedChildTenants.map(({ id }) => id)]
        const query = checkQuery(context.params.query || {}, queryKey, allAllowedTenantIds)
        context.params.query = query
        // if (context.params.query?.[queryKey] && allAllowedTenantIds.includes(context.params.query[queryKey])) {
        //     // the query already contains a valid and queryable tenantId, thus no override is necessary
        //     return
        // } else if (context.params.query?.[queryKey] && !allAllowedTenantIds.includes(context.params.query[queryKey])) {
        //     // the query contains a tenantId that is not allowed for this user, thus throw an error
        //     throw new Forbidden('Access denied!')
        // }
        // context.params.query = { ...context.params.query, [queryKey]: { $in: allAllowedTenantIds } }
    }
}

const checkQuery = (query: any, queryKey: string, allAllowedTenantIds: number[]) => {
    if (!query[queryKey]) {
        query[queryKey] = { $in: allAllowedTenantIds }
        return query
    }
    if (typeof query[queryKey] === 'number') {
        if (!allAllowedTenantIds.includes(query[queryKey])) {
            throw new Forbidden('Access denied!')
        }
    }
    if (query[queryKey]?.$nin) {
        throw new GeneralError('Querying with $nin is not allowed on tenant-id!')
    }
    if (query[queryKey]?.$in) {
        if (!query[queryKey].$in.every((id: number) => allAllowedTenantIds.includes(id))) {
            throw new Forbidden('Access denied!')
        }
    }
    if (query[queryKey]?.$ne) {
        if (!allAllowedTenantIds.includes(query[queryKey].$ne)) {
            throw new Forbidden('Access denied!')
        }
    }
    if (query[queryKey]?.$gt) {
        if (!allAllowedTenantIds.includes(query[queryKey].$gt)) {
            throw new Forbidden('Access denied!')
        }
    }
    if (query[queryKey]?.$lt) {
        if (!allAllowedTenantIds.includes(query[queryKey].$lt)) {
            throw new Forbidden('Access denied!')
        }
    }
    if (query[queryKey]?.$gte) {
        if (!allAllowedTenantIds.includes(query[queryKey].$gte)) {
            throw new Forbidden('Access denied!')
        }
    }
    if (query[queryKey]?.$lte) {
        if (!allAllowedTenantIds.includes(query[queryKey].$lte)) {
            throw new Forbidden('Access denied!')
        }
    }

    return query
}