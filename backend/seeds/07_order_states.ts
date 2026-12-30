
import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("order-states").del();

    
    // Inserts seed entries
    await knex('order-states').insert([
        { "name": "placed" },
        { "name": "assembled" },
        { "name": "delivered" },
        { "name": "payed" }
    ])
};
    