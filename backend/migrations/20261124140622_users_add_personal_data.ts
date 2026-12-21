import type { Knex } from "knex";
import { logger } from "../src/logger";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable('users', (table) => {
        table.string('firstName')
        table.string('lastName')
        table.boolean('allowNameSharing').defaultTo(false)
        table.boolean('allowEmailSharing').defaultTo(false)
    })
}


export async function down(knex: Knex): Promise<void> {
}

