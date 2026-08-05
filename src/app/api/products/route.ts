import { NextResponse } from "next/server";
import { getProductsStore, saveProductsStore, Product } from "@/lib/productsStore";

export async function GET() {
  const products = await getProductsStore();
  return NextResponse.json({ success: true, products });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, price, image, intro, description, specs, features, inStock } = body;

    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: "Product Name is required." },
        { status: 400 }
      );
    }

    const products = await getProductsStore();

    // Create unique ID based on name or slug
    const baseSlug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    
    let uniqueId = baseSlug || `product-${Date.now()}`;
    let counter = 1;
    while (products.some((p) => p.id === uniqueId)) {
      uniqueId = `${baseSlug}-${counter}`;
      counter++;
    }

    const newProduct: Product = {
      id: uniqueId,
      name: name.trim(),
      category: category ? category.trim() : "Medical Consumables",
      price: price ? price.toString().trim() : "",
      image: image || "/syringe.png",
      intro: intro ? intro.trim() : `${name.trim()} - Premium medical equipment line by REELIVE BIOLOGY.`,
      description: description ? description.trim() : `${name.trim()} manufactured under strict ISO cleanroom compliance for clinical excellence.`,
      specs: Array.isArray(specs) ? specs : [],
      features: Array.isArray(features) ? features : [],
      inStock: inStock !== undefined ? Boolean(inStock) : true,
      createdAt: new Date().toISOString(),
    };

    products.unshift(newProduct);
    const success = await saveProductsStore(products);

    if (!success) {
      return NextResponse.json(
        { error: "Failed to save new product to database." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product created successfully!",
      product: newProduct,
    });
  } catch (error) {
    console.error("POST Products API Error:", error);
    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 500 }
    );
  }
}
