import express, { type Express } from "express";
import productRoutes from './routes/product.routes.js';
import cors from "cors";

const app: Express = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://product-management-web-seven.vercel.app"
    ]
  })
);

app.use(express.json());

app.use('/api/products', productRoutes);

export default app;