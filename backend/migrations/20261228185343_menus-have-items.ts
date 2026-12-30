// For more information about this file see https://dove.feathersjs.com/guides/cli/knexfile.html
import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('menus-have-items', table => {
    table.increments('id')

    table.integer('quantity').notNullable().defaultTo(1)

    table.integer('menuId').unsigned().notNullable()
    table.integer('itemId').unsigned().notNullable()
    
    table.unique(['menuId', 'itemId'], { indexName: 'menus_have_items_constraint', useConstraint: true })

    table.foreign('menuId').references('id').inTable('menus').onDelete('CASCADE')
    table.foreign('itemId').references('id').inTable('items').onDelete('CASCADE')
  })
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('menus-have-items')
}
