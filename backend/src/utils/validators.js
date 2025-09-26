import { body } from 'express-validator';

export const registerValidator = [
  body('name').isLength({ min: 2 }).withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
  body('role').isIn(['student', 'teacher']).withMessage('Role must be student or teacher'),
];

export const loginValidator = [
  body('email').isEmail(),
  body('password').notEmpty(),
];

export const ideaValidator = [
  body('title').isLength({ min: 3 }),
  body('description').isLength({ min: 5 }),
];

export const commentValidator = [
  body('text').isLength({ min: 1 }),
];
