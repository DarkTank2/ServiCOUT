import type { Knex } from "knex";
import { logger } from "../src/logger";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable('items', (table) => {
        table.integer('tenantId')
        table.foreign('tenantId').references('id').inTable('tenants')
    })
}


export async function down(knex: Knex): Promise<void> {
}

