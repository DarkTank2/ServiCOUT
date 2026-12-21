import { HookContext } from "@feathersjs/feathers"

export const executeHookOnCondition = (condition: (context: HookContext) => boolean, hook: (context: HookContext) => Promise<any>, falsyCallback: (context: HookContext) => Promise<any> = (context) => Promise.resolve(context)) => {
  return async (context: HookContext) => {
    if (condition(context)) {
      return hook(context)
    }
    return falsyCallback(context)
  }
}