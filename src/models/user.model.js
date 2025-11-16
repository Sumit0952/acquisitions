import { 
  pgTable, 
  serial, 
  varchar, 
  timestamp, 
  uniqueIndex 
} from 'drizzle-orm/pg-core';

export const users = pgTable(
  'users',
  {
    id: serial('id').primaryKey(),

    name: varchar('name', { length: 256 }).notNull(),

    email: varchar('email', { length: 256 })
      .notNull()
      .unique(),

    password: varchar('password', { length: 512 }).notNull(),

    role: varchar('role', { length: 50 })
      .notNull()
      .default('user'),

    created_at: timestamp('created_at').defaultNow(),

    updated_at: timestamp('updated_at')
      .defaultNow()
      .$onUpdate(() => new Date()),
  },

  // Table-level constraints (optional but correct)
  (table) => ({
    emailUnique: uniqueIndex('email_unique_idx').on(table.email),
  })
);
