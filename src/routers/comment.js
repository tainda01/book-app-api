import express from 'express';
import { addComment, getComments } from '../controllers/comment';

const router = express.Router();

router.get(`/comment/:product_id`,getComments)

router.post(`/comment`,addComment)

export default router;