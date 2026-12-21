import { Tenant } from "../client"
import { HookContext } from "../declarations"

export const getAllChildTenants = async (tenantId: number, context: HookContext): Promise<Tenant[]> => {
    // let children = (await context.app.service('tenants').find({ query: { parentId: tenantId }, paginate: false })) as Tenant[]
    let children = (await context.app.service('tenants').find({ query: { parentId: tenantId, $limit: 100 }, requestId: context.params.requestId })).data as Tenant[]
    if (children.length === 0) return []
    let allCollectedChildren: Tenant[] = []
    for (let child of children) {
        allCollectedChildren.push(child, ...(await getAllChildTenants(child.id, context)))
    }
    return allCollectedChildren
}