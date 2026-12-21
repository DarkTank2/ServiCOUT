import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("tenants").del();

    
    // Inserts seed entries
    const { TENANT_ID } = process.env
    if (!TENANT_ID) {
        throw new Error('TENANT_ID environment variable is not set')
    }
    await knex('tenants').insert([
        { name: TENANT_ID, currentEventName: '', limits: -1 }
    ])
};
