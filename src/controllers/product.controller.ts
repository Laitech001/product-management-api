import { type Request, type Response} from 'express';
import { type CreateProductBody, type UpdateProductBody } from '../types/product.js'
import * as productService from '../services/product.service.js';

export const getProducts = async (req: Request, res: Response) => {
  const products = await productService.getProducts();

  res.status(200).json(products);
}

export const getProductById = async (req: Request, res: Response) => {
  
  const productId = Number(req.params.id);

  const product = await productService.getProductById(productId);

  return res.status(200).json(product);
}

export const createProduct = async (req: Request<{}, {}, CreateProductBody>, res: Response) => {
  try {

    const newProduct = await productService.createProduct(req.body)

    return res.status(201).json(newProduct);
  } catch (error) {
    return res.status(400).json({
      message: error instanceof Error ? error.message : 'Something went wrong'
    })
  }
}

export const updateProductById = async (req: Request<{id: string}, {}, UpdateProductBody>, res: Response) => {
  const productId = Number(req.params.id);

  const body = req.body;

  const product = await productService.updateProduct(body, productId);

  return res.status(200).json(product);
}

export const deleteProductById = async (req: Request<{id: string}>, res: Response) => {
  const productId = Number(req.params.id);

  const deletedProduct = await productService.deleteProduct(productId);

  return res.status(204).json({
    message: 'Product deleted sucessfully',
    product: deletedProduct
  })
}