import express from 'express';
import { loginUser, registerUser ,getAllUsers} from '../controllers/user.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.post('/login',authMiddleware, loginUser);
router.post('/register', registerUser);
router.get('/getalluser', getAllUsers)
export default router;