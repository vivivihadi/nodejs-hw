import { Router } from 'express';
import { celebrate } from 'celebrate';
import { registerUser, loginUser, logoutUser, refreshSession } from '../controllers/authControllers.js';
import { registerUserSchema, loginUserSchema } from '../validations/authValidations.js';

const router = Router();

router.post("/auth/register", celebrate(registerUserSchema), registerUser);
router.post("/auth/login", celebrate(loginUserSchema), loginUser);
router.post("/auth/logout", celebrate(), logoutUser);
router.get("/auth/refresh", celebrate(), refreshSession);
export default router;
