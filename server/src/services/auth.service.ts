import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { users } from '../db/schema.js';
import { AppError } from '../utils/AppError.js';
import { env } from '../config/env.js';

interface RegisterInput {
    name: string;
    email: string;
    password: string;
}

interface LoginInput {
    email: string;
    password: string;
}

export const register = async (input: RegisterInput) => {

    const existingUser = await db.query.users.findFirst({
        where: eq(users.email, input.email),
    });

    if (existingUser) {
        throw new AppError('Email already in use', 409);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(input.password, salt);

    const [newUser] = await db.insert(users).values({
        name: input.name,
        email: input.email,
        password: hashedPassword,
        role: 'Member',
    }).returning({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
    });

    return newUser;
};

export const login = async (input: LoginInput) => {
    const user = await db.query.users.findFirst({
        where: eq(users.email, input.email),
    });

    if (!user) {
        throw new AppError('Invalid email or password', 401);
    }

    const isMatch = await bcrypt.compare(input.password, user.password);
    if (!isMatch) {
        throw new AppError('Invalid email or password', 401);
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
};


export const getUserById = async (userId: number) => {
    const user = await db.query.users.findFirst({
        where: eq(users.id, userId),
        columns: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
        },
    });

    return user;
};