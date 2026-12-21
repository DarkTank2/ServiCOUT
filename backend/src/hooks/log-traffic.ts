import { HookContext } from "@feathersjs/feathers"
import { logger } from "../logger"

export const logTraffic = () => {
  return async (context: HookContext, next: () => Promise<any>) => {
    const { method, path, params } = context
    const provider = params.provider || 'internal'
    params.requestId = params.requestId || Math.round(Math.random()*1000000)
    const requestId = params.requestId

    let payload = `[${requestId}] Source="${provider}" | Path.Method="${path}.${method}"`
    if (params.user) {
        payload += ` | User="${params.user.id}" | Tenant="${params.user.tenantId}"`
    }

    logger.debug(`Incoming ${payload}`)

    await next()
    
    logger.debug(`Outgoing ${payload}`)
  }
}