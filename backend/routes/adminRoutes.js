import express from 'express'
import { addProduct, deleteProduct, getAllProducts, getProductById, importProducts, updateProduct, updateProductValues } from '../controllers/adminController.js';
import { auth } from '../middlewares/auth.js';
import { authorize } from '../middlewares/authorize.js';

const router = express.Router();

router.use(auth,authorize)

router.get('/import',importProducts)
router.get('/', getAllProducts)
router.get('/:id', getProductById)
router.post('/add',addProduct)
router.delete('/delete/:id',deleteProduct)
router.patch('/update/:id', updateProductValues)
router.put('/update/:id',updateProduct)
export default router;