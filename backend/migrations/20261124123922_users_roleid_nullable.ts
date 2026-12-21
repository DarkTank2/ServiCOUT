import type { Knex } from "knex";
import { logger } from "../src/logger";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable('users', (table) => {
        table.setNullable('roleId')
    })
}


export async function down(knex: Knex): Promise<void> {
}

