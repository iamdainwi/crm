import { Router } from 'express';
import { z } from 'zod';
import * as ContactController from '../controllers/contact.controller.js';
import { validate } from '../middlewares/validate.js';
import { isAuth } from '../middlewares/isAuth.js';

const router = Router();

const createContactSchema = z.object({
    body: z.object({
        firstName: z.string().min(1, "First Name is required"),
        lastName: z.string().optional(),
        email: z.string().email(),
        phone: z.string().optional(),
        companyId: z.number().optional(),
    }),
});

router.use(isAuth);
router.get('/', ContactController.getAll);
router.post('/', validate(createContactSchema), ContactController.create);

export { router as contactRouter };