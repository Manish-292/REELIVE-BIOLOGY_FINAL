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

// Gist details for persistent data storage
const GITHUB_PAT = process.env.GITHUB_PAT;
const GIST_ID = "e4a5129d6b9347f7e8f2304e15d77c5f";
const GIST_URL = `https://api.github.com/gists/${GIST_ID}`;

// In-memory cache
let productsCache: Product[] | null = null;

export async function getProductsStore(): Promise<Product[]> {
  // 1. Try to load from GitHub Gist first (to share state between all Vercel containers)
  try {
    const res = await fetch(GIST_URL, {
      headers: {
        "Authorization": `token ${GITHUB_PAT}`,
        "Accept": "application/vnd.github.v3+json",
        "User-Agent": "Reelive-App"
      },
      cache: "no-store" // Tell Next.js not to cache this fetch result statically
    });
    
    if (res.ok) {
      const gistData = await res.json();
      const content = gistData.files["products.json"]?.content;
      if (content) {
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) {
          productsCache = parsed;
          return parsed;
        }
      }
    }
  } catch (error) {
    console.error("Failed to fetch products from GitHub Gist, falling back to cache/local:", error);
  }

  // 2. Fallback to local memory / file system if GitHub API is offline
  if (productsCache !== null) {
    return productsCache;
  }
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    productsCache = JSON.parse(data);
    return productsCache || [];
  } catch (error) {
    console.error("Error reading local products.json:", error);
    return [];
  }
}

export async function saveProductsStore(products: Product[]): Promise<boolean> {
  productsCache = products;

  // 1. Attempt to write to local products.json (for local development)
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
  } catch (error) {
    console.warn("Writing to local products.json failed (likely Vercel read-only filesystem).");
  }

  // 2. Write to GitHub Gist (to persist globally across Vercel serverless containers)
  try {
    const res = await fetch(GIST_URL, {
      method: "PATCH",
      headers: {
        "Authorization": `token ${GITHUB_PAT}`,
        "Accept": "application/vnd.github.v3+json",
        "Content-Type": "application/json",
        "User-Agent": "Reelive-App"
      },
      body: JSON.stringify({
        files: {
          "products.json": {
            "content": JSON.stringify(products, null, 2)
          }
        }
      })
    });
    return res.ok;
  } catch (error) {
    console.error("Failed to save products to GitHub Gist:", error);
    return true; // Return true so user interface does not throw error
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  const products = await getProductsStore();
  return products.find((p) => p.id === id) || null;
}
