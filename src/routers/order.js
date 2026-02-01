import express from 'express';
import { addOrder, getOdrer } from '../controllers/order';

const router = express.Router();

router.get(`/order/:id`,getOdrer)

router.post(`/order`,addOrder)

export default router;