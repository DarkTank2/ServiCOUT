// For more information about this file see https://dove.feathersjs.com/guides/cli/knexfile.html
import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('menus', table => {
    table.increments('id')

    table.string('name').notNullable()
    table.float('discount').notNullable().defaultTo(0)
    table.boolean('isActive').notNullable().defaultTo(true)

    table.integer('tenantId').unsigned().notNullable()
    table.foreign('tenantId').references('id').inTable('tenants').onDelete('CASCADE')
  })
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('menus')
}
