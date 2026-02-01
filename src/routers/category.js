import express from 'express';
import { getCategories,addCategory } from '../controllers/category';

const router = express.Router();

router.get(`/category`,getCategories)

router.post(`/category`,addCategory)

export default router;