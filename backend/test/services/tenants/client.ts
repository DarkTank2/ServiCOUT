import assert from "node:assert";
import { ClientApplication } from "../../../src/client";
import { authenticateAsMainTenantAdmin, subTenant2, subTenant21, subtenant2AdminUser } from "../../helpers";

export const tenantClientTests = [
    {
        name: '[tenants] create subtenant as main-tenant-admin',
        cb: (client: ClientApplication) => {
            return async () => {
                await authenticateAsMainTenantAdmin(client)
                let newTenant = await client.service('tenants').create(subTenant2)
                assert.ok(newTenant, 'Created new sub-tenant for main tenant as main-tenant-admin')
            }
        }
    },
    {
        name: '[tenants] create subtenant as subtenant-admin',
        cb: (client: ClientApplication) => {
            return async () => {
                await authenticateAsMainTenantAdmin(client)
                await client.service('users').create(subtenant2AdminUser)
                await client.authenticate({ email: subtenant2AdminUser.email, password: subtenant2AdminUser.password, strategy: 'local' })
                try {
                    await client.service('tenants').create(subTenant21)
                    assert.fail('Subtenant-admin should not be able to create subtenant')
                } catch (error: any) {
                    assert.strictEqual(error.code, 403)
                    assert.strictEqual(error.className, 'forbidden')
                }
            }
        }
    }
    
]