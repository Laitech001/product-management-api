export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  description: string;
}

export interface CreateProductBody {
  name: string;
  price: number;
  stock: number;
  description: string;
}

export interface UpdateProductBody {
  name?: string;
  price?: number;
  stock: number;
  description?: string;
}