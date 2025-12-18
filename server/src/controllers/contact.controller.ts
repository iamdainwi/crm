import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync.js';
import * as ContactService from '../services/contact.service.js';

export const getAll = catchAsync(async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const result = await ContactService.getContacts(page, limit);
    res.status(200).json({ status: 'success', ...result });
});

export const create = catchAsync(async (req: Request, res: Response) => {
    const result = await ContactService.createContact({
        ...req.body,
        assignedTo: req.user?.id
    });
    res.status(201).json({ status: 'success', data: result });
});