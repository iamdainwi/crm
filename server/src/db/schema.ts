import { relations } from 'drizzle-orm';
import {
    pgTable,
    serial,
    text,
    timestamp,
    integer,
    pgEnum
} from 'drizzle-orm/pg-core';

// ----------------------------------------------------------------------
// 1. ENUMS (Type Safety for fixed values)
// ----------------------------------------------------------------------
export const contactStatusEnum = pgEnum('contact_status', ['New', 'Active', 'Negotiation', 'Won', 'Lost']);
export const activityTypeEnum = pgEnum('activity_type', ['Note', 'Call', 'Email', 'Meeting']);
export const userRoleEnum = pgEnum('user_role', ['Admin', 'Member']);

// ----------------------------------------------------------------------
// 2. TABLES
// ----------------------------------------------------------------------

// USERS: The people logging into your CRM (your sales team)
export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    password: text('password').notNull(), // Hashed password
    role: userRoleEnum('role').default('Member'),
    createdAt: timestamp('created_at').defaultNow(),
});

// COMPANIES: The organizations you are doing business with (e.g., "Acme Corp")
export const companies = pgTable('companies', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    domain: text('domain'), // e.g., "acme.com" - useful for auto-fetching logos
    address: text('address'),
    ownerId: integer('owner_id').references(() => users.id), // The sales rep assigned to this account
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// CONTACTS: The actual humans at those companies
export const contacts = pgTable('contacts', {
    id: serial('id').primaryKey(),
    firstName: text('first_name').notNull(),
    lastName: text('last_name'),
    email: text('email').notNull(),
    phone: text('phone'),
    position: text('position'), // e.g., "CTO"

    // Relationships
    companyId: integer('company_id').references(() => companies.id), // Link to Company
    assignedTo: integer('assigned_to').references(() => users.id),   // Link to Sales Rep

    status: contactStatusEnum('status').default('New'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

// ACTIVITIES: The timeline history (The "Brain" of the CRM)
export const activities = pgTable('activities', {
    id: serial('id').primaryKey(),

    // Who performed the action?
    userId: integer('user_id').references(() => users.id).notNull(),

    // Who was it with? (Link to Contact)
    contactId: integer('contact_id').references(() => contacts.id).notNull(),

    type: activityTypeEnum('type').default('Note'),
    content: text('content').notNull(), // "Called John, he is interested in the pro plan"

    createdAt: timestamp('created_at').defaultNow(),
});

// ----------------------------------------------------------------------
// 3. RELATIONS (For Drizzle Query Builder)
// ----------------------------------------------------------------------

// USERS RELATIONS
export const usersRelations = relations(users, ({ many }) => ({
    assignedContacts: many(contacts, { relationName: 'rep_contacts' }),
    activities: many(activities),
}));

// COMPANIES RELATIONS
export const companiesRelations = relations(companies, ({ one, many }) => ({
    owner: one(users, {
        fields: [companies.ownerId],
        references: [users.id],
    }),
    contacts: many(contacts),
}));

// CONTACTS RELATIONS
export const contactsRelations = relations(contacts, ({ one, many }) => ({
    company: one(companies, {
        fields: [contacts.companyId],
        references: [companies.id],
    }),
    assignedAgent: one(users, {
        fields: [contacts.assignedTo],
        references: [users.id],
        relationName: 'rep_contacts',
    }),
    activities: many(activities),
}));

// ACTIVITIES RELATIONS
export const activitiesRelations = relations(activities, ({ one }) => ({
    user: one(users, {
        fields: [activities.userId],
        references: [users.id],
    }),
    contact: one(contacts, {
        fields: [activities.contactId],
        references: [contacts.id],
    }),
}));