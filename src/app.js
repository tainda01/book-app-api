import express from 'express';
import productRouter from "./routers/product";
import authRouter from "./routers/auth";
import categoryRouter from "./routers/category";
import orderRouter from "./routers/order";
import commentRouter from "./routers/comment"
import { connectDB } from './config/db';
import dotenv from 'dotenv';
import cors from 'cors'

const PORT = 8080;

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

connectDB(process.env.DB_URI);

app.use(`/api`,authRouter)
app.use(`/api`,productRouter)
app.use(`/api`,categoryRouter)
app.use(`/api`,orderRouter)
app.use(`/api`,commentRouter)

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
  });
export const viteNodeApp = app;