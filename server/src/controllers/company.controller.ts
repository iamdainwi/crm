import { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync.js';
import * as CompanyService from '../services/company.service.js';

export const getAll = catchAsync(async (req: Request, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result = await CompanyService.getCompanies(page, limit);

    res.status(200).json({ status: 'success', ...result });
});

export const create = catchAsync(async (req: Request, res: Response) => {
    const ownerId = req.user?.id;

    const result = await CompanyService.createCompany({ ...req.body, ownerId });

    res.status(201).json({ status: 'success', data: result });
});