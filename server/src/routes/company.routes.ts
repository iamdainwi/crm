import { Router } from 'express';
import { z } from 'zod';
import * as CompanyController from '../controllers/company.controller.js';
import { validate } from '../middlewares/validate.js';
import { isAuth } from '../middlewares/isAuth.js';

const router = Router();

const createCompanySchema = z.object({
    body: z.object({
        name: z.string().min(2, "Company name is required"),
        domain: z.string().optional(),
        address: z.string().optional(),
    }),
});

router.use(isAuth);

router.get('/', CompanyController.getAll);
router.post('/', validate(createCompanySchema), CompanyController.create);

export { router as companyRouter };