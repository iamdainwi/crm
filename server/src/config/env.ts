import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
    PORT: z.string().default('4000'),
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string().min(10),
    NODE_ENV: z.enum(['development', 'production']).default('development'),
});

const envParsed = envSchema.safeParse(process.env);

if (!envParsed.success) {
    console.error('Invalid environment variables:', envParsed.error.format());
    process.exit(1);
}

export const env = envParsed.data;