import { CategoriesData, ClientApplication, TenantData, UserData } from "../src/client";

export const mainTenantAdminUser = {
    email: process.env.EMAIL,
    password: process.env.PASSWORD,
    strategy: 'local'
}
export const authenticateAsMainTenantAdmin = (client: ClientApplication) => {
    return client.authenticate(mainTenantAdminUser)
}
export const subTenant: TenantData = {
    name: 'Subtenant-1',
    parentId: 1,
    enableLogs: false
}
export const subTenant2: TenantData = {
    name: 'Subtenant-2',
    parentId: 1,
    enableLogs: false
}
export const subTenant21: TenantData = {
    name: 'Subtenant-2-1',
    parentId: 2,
    enableLogs: false
}
export const subtenantAdminUser: UserData = {
    email: 'subtenant-admin',
    password: process.env.PASSWORD,
    tenantId: 2,
    roleId: 1
}
export const authenticateAsSubtenantAdmin = (client: ClientApplication) => {
    const { email, password } = subtenantAdminUser
    return client.authenticate({ email, password, strategy: 'local' })
}
export const parentTenantUser: UserData = {
    email: 'parentUser',
    password: process.env.PASSWORD,
    tenantId: 1,
    roleId: 4
}
export const subtenant2AdminUser: UserData = {
    email: 'subtenant2-admin',
    password: process.env.PASSWORD,
    roleId: 2,
    tenantId: 3
}

export const testCategory1: CategoriesData = {
    name: 'Test Category 1',
    tenantId: 1,
    active: true,
    shippedToUsers: true
}
export const testCategory2: CategoriesData = {
    name: 'Test Category 2',
    tenantId: 2,
    active: true,
    shippedToUsers: true
}