import type { Knex } from "knex";
import { logger } from "../src/logger";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable('orders', (table) => {
        table.integer('orderStateId')
        table.foreign('orderStateId').references('id').inTable('order-states')
        table.dropColumn('finished')
        table.dropColumn('waiter')
        table.integer('userId')
        table.foreign('userId').references('id').inTable('users')
    })
}


export async function down(knex: Knex): Promise<void> {
}

