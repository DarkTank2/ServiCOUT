
import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("sizes").del();

    
    // Inserts seed entries
    await knex('sizes').insert([
        { "name": "1/8l" },
        { "name": "1/4l" },
        { "name": "1/2l" },
        { "name": "0,33l Fl." },
        { "name": "0,5l Fl." },
        { "name": "Flasche" },
        { "name": "-" },
        { "name": "0,25L" },
        { "name": "0,5L" },
        { "name": "1L Flasche" },
        { "name": "1/8L" },
        { "name": "0,7L" },
        { "name": "Glas" },
        { "name": "0,33L" },
        { "name": "für Spielfelder" },
        { "name": "0,5l" },
        { "name": "0,3l" },
        { "name": "0,33l" },
        { "name": "0,25l" },
        { "name": "2cl" },
        { "name": "Wein" },
        { "name": "Bier" },
        { "name": "Krug" },
        { "name": "Sekt" }
    ])
};
    