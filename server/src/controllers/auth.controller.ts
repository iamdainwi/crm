import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync.js';
import * as AuthService from '../services/auth.service.js';

export const register = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.register(req.body);
    res.status(201).json({
        status: 'success',
        data: result,
    });
});

export const login = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthService.login(req.body);
    res.status(200).json({
        status: 'success',
        data: result,
    });
});

export const getMe = catchAsync(async (req: Request, res: Response) => {
    // req.user is populated by the isAuth middleware (from the token)
    const userId = req.user?.id;

    if (!userId) {
        return res.status(401).json({ message: "User not authenticated" });
    }

    // Fetch fresh data from DB
    const user = await AuthService.getUserById(userId);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
        status: 'success',
        user,
    });
});