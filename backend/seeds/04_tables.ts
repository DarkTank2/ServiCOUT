
import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("tables").del();

    
    // Inserts seed entries
    await knex('tables').insert([
        { name: 'Tisch #1' },
        { name: 'Tisch #2' },
        { name: 'Tisch #3' },
        { name: 'Tisch #4' },
        { name: 'Tisch #5' },
        { name: 'Tisch #6' },
        { name: 'Tisch #7' },
        { name: 'Tisch #8' },
        { name: 'Tisch #9' },
        { name: 'Tisch #10' },
        { name: 'Tisch #11' },
        { name: 'Tisch #12' },
        { name: 'Tisch #13' },
        { name: 'Tisch #14' },
        { name: 'Tisch #15' },
        { name: 'Tisch #16' },
        { name: 'Tisch #17' },
        { name: 'Tisch #18' }
    ])
};
    