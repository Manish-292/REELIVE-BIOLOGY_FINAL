import fs from "fs/promises";
import path from "path";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  intro: string;
  description: string;
  specs: ProductSpec[];
  features: string[];
  inStock: boolean;
  createdAt: string;
}

const DATA_FILE = path.join(process.cwd(), "src", "data", "products.json");

// In-memory cache for Vercel/read-only environments
let productsCache: Product[] | null = null;

export async function getProductsStore(): Promise<Product[]> {
  if (productsCache !== null) {
    return productsCache;
  }
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    productsCache = JSON.parse(data);
    return productsCache || [];
  } catch (error) {
    console.error("Error reading products.json:", error);
    return [];
  }
}

export async function saveProductsStore(products: Product[]): Promise<boolean> {
  productsCache = products;
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.warn("Writing to products.json failed (likely Vercel read-only filesystem). Falling back to in-memory state:", error);
    return true; // Return true to prevent 500 errors in read-only environments
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProductsStore();
  return products.find((p) => p.id === id) || null;
}
