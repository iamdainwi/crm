import { eq, sql } from 'drizzle-orm';
import { db } from '../db/index.js';
import { companies } from '../db/schema.js';

export const getCompanies = async (page: number = 1, limit: number = 10) => {
    const offset = (page - 1) * limit;

    const data = await db.select()
        .from(companies)
        .limit(limit)
        .offset(offset)
        .orderBy(companies.createdAt);

    const [countResult] = await db
        .select({ count: sql<number>`count(*)` })
        .from(companies);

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

export const createCompany = async (input: { name: string; domain?: string; address?: string; ownerId?: number }) => {
    const [newCompany] = await db.insert(companies)
        .values({
            name: input.name,
            domain: input.domain,
            address: input.address,
            ownerId: input.ownerId,
        })
        .returning();

    return newCompany;
};