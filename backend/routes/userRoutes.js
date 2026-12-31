import express from 'express'
import { auth } from '../middlewares/auth.js';
import { userProfile } from '../controllers/userController.js';

const router = express.Router();

router.use(auth)

router.get("/",userProfile)

export default router;