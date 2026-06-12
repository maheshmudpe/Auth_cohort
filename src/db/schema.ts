// Tables define honge yaha prr

import { pgTable , uuid , varchar , text, boolean, timestamp   } from  "drizzle-orm/pg-core";


export const usersTable = pgTable('users' , {

    id: uuid('id').primaryKey().defaultRandom().notNull(),

    firstName: varchar("first_name" , { length: 45 } ).notNull(),
    lastName: varchar("last_name" , { length: 45 } ),

    email: varchar("email" , {length: 322}).notNull().unique(),
    emallVerified:boolean('email_verified').default(false).notNull(),

    password:varchar('password', {length:66 }),

    salt:text('salt'),


    createdAt:timestamp('created_at').defaultNow().notNull(),
    updatedAt:timestamp('Updated_at').$onUpdate(() => new Date())


})


//ORM - JS (camelCase) -- DB Snake_case