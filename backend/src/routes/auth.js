import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import prisma from '../lib/prisma.js';
const router = Router();
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
router.post('/login', async (req, res) => {
    try {
        const { email, password } = loginSchema.parse(req.body);
        const admin = await prisma.admin.findUnique({ where: { email } });
        if (!admin) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, {
            expiresIn: '7d',
        });
        res.json({
            token,
            user: {
                id: admin.id,
                email: admin.email,
            },
        });
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ message: 'Validation failed', errors: error.issues });
        }
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});
export default router;
//# sourceMappingURL=auth.js.map