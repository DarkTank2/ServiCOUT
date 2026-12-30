import { HookContext } from "@feathersjs/feathers"

export const disableEvents = () => {
    return (context: HookContext) => {
        context.event = null
    }
}