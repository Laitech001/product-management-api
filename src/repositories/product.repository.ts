import { pool } from "../config/db.js";
import type { Product, CreateProductBody, UpdateProductBody } from "../types/product.js";

export const createProduct = async (productData: CreateProductBody) => {
  const { name, price, description, stock} = productData

  const result = await pool.query<Product>(
    `
    INSERT INTO products (name, price, description, stock)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [name, price, description, stock]
  );

  return result.rows[0]!;
}

export const getProducts = async () => {
  const result = await pool.query<Product>(
    'SELECT * FROM products'
  );

  return result.rows;
}

export const getProductById = async (productId: number) => {
  const result = await pool.query<Product>(
    `
    SELECT * FROM products
    WHERE id = $1
    `,
    [productId]
  )

  return result.rows;
}

export const updateProduct = async (productData: UpdateProductBody, productId: number) => {
  const { name, price, description, stock } = productData

  const updates: string[] = [];
  const values: (string | number)[] = [];

  if (name !== undefined) {
    updates.push(`name = $${values.length + 1}`);
    values.push(name);
  }

  if (price !== undefined) {
    updates.push(`price = $${values.length + 1}`);
    values.push(price);
  }

  if (stock !== undefined) {
    updates.push(`stock = $${values.length + 1}`);
    values.push(stock);
  }

  if (description !== undefined) {
    updates.push(`description = $${values.length + 1}`);
    values.push(description);
  }

  // reject an empty string
  if (updates.length === 0) {
    throw new Error("At least one field is required");
  }

  values.push(productId);

  const result = await pool.query<Product>(
    `
    UPDATE products
    SET ${updates.join(", ")}
    WHERE id = $${values.length}
    RETURNING *;
    `,
    values
  );

  return result.rows[0]!;
}

export const deleteProduct = async (productId: number): Promise<void> => {
  const result = await pool.query(
    `
    DELETE FROM products
    WHERE id = $1
    RETURNING *
    `,
    [productId]
  );

  if (result.rows.length === 0) {
    throw new Error('Product not found');
  }

  return result.rows[0];
}