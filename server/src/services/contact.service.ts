import { eq, sql, desc } from 'drizzle-orm';
import { db } from '../db/index.js';
import { contacts } from '../db/schema.js';

export const getContacts = async (page: number = 1, limit: number = 10) => {
    const offset = (page - 1) * limit;

    // 1. Fetch Contacts WITH Company data
    const data = await db.query.contacts.findMany({
        limit: limit,
        offset: offset,
        orderBy: [desc(contacts.createdAt)],
        with: {
            company: {
                columns: { name: true, id: true } // Only fetch what we need
            }
        }
    });

    // 2. Count Total
    const [countResult] = await db
        .select({ count: sql<number>`count(*)` })
        .from(contacts);

    return {
        data,
        metadata: {
            total: Number(countResult.count),
            page,
            limit,
            totalPages: Math.ceil(Number(countResult.count) / limit)
        }
    };
};

export const createContact = async (input: any) => {
    const [newContact] = await db.insert(contacts)
        .values({
            ...input,
            // Ensure status defaults to 'New' if not provided
            status: input.status || 'New',
        })
        .returning();
    return newContact;
};