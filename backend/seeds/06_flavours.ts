
import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("flavours").del();

    
    // Inserts seed entries
    await knex('flavours').insert([
        { "name": "pur" },
        { "name": "gspr. Wasser" },
        { "name": "gspr. Mineral" },
        { "name": "-" },
        { "name": "gesp. Min." },
        { "name": "gesp. Leitung" },
        { "name": "rot" },
        { "name": "weiss" },
        { "name": "vegan" }
    ])
};
    