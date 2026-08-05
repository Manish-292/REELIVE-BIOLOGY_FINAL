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

export async function getProductsStore(): Promise<Product[]> {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading products.json:", error);
    return [];
  }
}

export async function saveProductsStore(products: Product[]): Promise<boolean> {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error writing products.json:", error);
    return false;
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProductsStore();
  return products.find((p) => p.id === id) || null;
}
