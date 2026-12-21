import { Knex } from "knex";
import { app } from '../src/app'
import type { LocalStrategy } from "@feathersjs/authentication-local";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("users").del();

    
    // Inserts seed entries
    let { EMAIL, PASSWORD } = process.env
    let localStrategy = app.service('authentication').getStrategy('local') as LocalStrategy
    await knex('users').insert({
        email: EMAIL,
        password: await localStrategy.hashPassword(PASSWORD!, {}),
        tenantId: 1,
        roleId: 1
    })
};
