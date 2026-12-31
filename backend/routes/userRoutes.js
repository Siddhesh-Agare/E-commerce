import express from 'express'
import { auth } from '../middlewares/auth.js';
import { updateUserProfile, userProfile } from '../controllers/userController.js';

const router = express.Router();

router.use(auth)

router.get("/",userProfile);
router.patch("/update",updateUserProfile);

export default router;