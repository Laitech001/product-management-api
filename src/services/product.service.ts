import type { Product, CreateProductBody, UpdateProductBody } from "../types/product.js";
import * as productRepo from '../repositories/product.repository.js'

export const getProducts = async () => {
  const products: Product[] = await productRepo.getProducts();

  return products;
}

export const getProductById = async (productId: number) => {
  if (Number.isNaN(productId)) {
    throw new Error('Product ID must be a valid number');
  }

  const product: Product[] = await productRepo.getProductById(productId);

  if (!product) {
    throw new Error('Product not found');
  }
  
  return product;
}

export const createProduct = async ( 
  productData: CreateProductBody
) => {
  const { name, price, description, stock } = productData;

  if (Number.isNaN(price)) {
    throw new Error("Price must be a number");
  }

  if (Number.isNaN(stock)) {
    throw new Error('Stock must be a number');
  }

  if (!name || !price || !description || stock === undefined) {
    throw new Error("All fields are required");
  }

  const newProduct: Product = await productRepo.createProduct(productData);

  return newProduct;
}

export const updateProduct = async (productData: UpdateProductBody, productId: number) => {
  const { name, price, description, stock } = productData;

  if (Number.isNaN(productId)) {
    throw new Error('Product ID must be valid')
  }
  
  if (price !== undefined && Number.isNaN(price)) {
    throw new Error("Price must be a number");
  }

  if (stock !== undefined && Number.isNaN(stock)) {
    throw new Error("Stock must be a number");
  }

  if (
    name === undefined &&
    price === undefined &&
    description === undefined &&
    stock === undefined
  ) {
    throw new Error("At least one field must be provided");
  }

  const product: Product = await productRepo.updateProduct(productData, productId);
  
  return product;
}

export const deleteProduct = async (productId: number): Promise<void> => {

  if (Number.isNaN(productId)) {
    throw new Error('Product ID must be a number')
  }

  const deletedProduct = await productRepo.deleteProduct(productId)

  return deletedProduct;
}