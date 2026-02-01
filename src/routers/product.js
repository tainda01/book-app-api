import express from 'express';
import { addProduct, deleteProduct, getProductByCategory, getProductById, getProducts, updateProduct } from '../controllers/product';

const router = express.Router();

router.get(`/products`,getProducts)

router.get(`/products/:id`,getProductById)

router.get(`/products_category/:category`,getProductByCategory)

router.post(`/products`,addProduct)

router.put(`/products/:id`,updateProduct)

router.delete(`/products/:id`,deleteProduct)

export default router;