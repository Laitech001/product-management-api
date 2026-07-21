import express, { type Express } from "express";
import productRoutes from './routes/product.routes.js';

const app: Express = express();

app.use(express.json());

app.use('/api/products', productRoutes);

export default app;