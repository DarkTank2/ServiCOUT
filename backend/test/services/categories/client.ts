import assert from "node:assert";
import { ClientApplication } from "../../../src/client";
import { authenticateAsMainTenantAdmin, authenticateAsSubtenantAdmin, testCategory1, testCategory2 } from "../../helpers";

export const categoryClientTests = [
    {
        name: '[categories] create category for same tenant as main-tenant-admin',
        cb: (client: ClientApplication) => {
            return async () => {
                await authenticateAsMainTenantAdmin(client)
                let newCategory = await client.service('categories').create(testCategory1)
                assert.ok(newCategory, 'Created new category for same tenant as main-tenant-admin')
            }
        }
    },
    {
        name: '[categories] create category for subtenant as main-tenant-admin',
        cb: (client: ClientApplication) => {
            return async () => {
                await authenticateAsMainTenantAdmin(client)
                let newCategory = await client.service('categories').create(testCategory2)
                assert.ok(newCategory, 'Created new category for subtenant as main-tenant-admin')
            }
        }
    },
    {
        name: '[categories] create category for parent tenant as subtenant-account',
        cb: (client: ClientApplication) => {
            return async () => {
                await authenticateAsSubtenantAdmin(client)
                try {
                    await client.service('categories').create(testCategory1)
                    assert.fail('Subtenant-account should not be able to create category for parent tenant')
                } catch (error: any) {
                    assert.strictEqual(error.code, 403)
                    assert.strictEqual(error.className, 'forbidden')
                }
            }
        }
    },
    {
        name: '[categories] read categories as subtenant-user',
        cb: (client: ClientApplication) => {
            return async () => {
                await authenticateAsSubtenantAdmin(client)
                let categories = await client.service('categories').find({
                    query: {
                        tenantId: 2
                    }
                })
                assert.ok(categories, 'Read categories for subtenant')
            }
        }
    }
]