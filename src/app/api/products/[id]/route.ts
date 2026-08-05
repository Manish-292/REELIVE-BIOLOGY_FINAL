import { NextResponse } from "next/server";
import { getProductsStore, saveProductsStore } from "@/lib/productsStore";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  const resolvedParams = await params;
  const id = decodeURIComponent(resolvedParams.id);
  const products = await getProductsStore();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true, product });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const resolvedParams = await params;
    const id = decodeURIComponent(resolvedParams.id);
    const body = await request.json();

    const products = await getProductsStore();
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const currentProduct = products[index];

    const updatedProduct = {
      ...currentProduct,
      name: body.name !== undefined ? body.name.trim() : currentProduct.name,
      category: body.category !== undefined ? body.category.trim() : currentProduct.category,
      price: body.price !== undefined ? body.price.toString().trim() : currentProduct.price,
      image: body.image !== undefined ? body.image : currentProduct.image,
      intro: body.intro !== undefined ? body.intro.trim() : currentProduct.intro,
      description: body.description !== undefined ? body.description.trim() : currentProduct.description,
      specs: Array.isArray(body.specs) ? body.specs : currentProduct.specs,
      features: Array.isArray(body.features) ? body.features : currentProduct.features,
      inStock: body.inStock !== undefined ? Boolean(body.inStock) : currentProduct.inStock,
      updatedAt: new Date().toISOString(),
    };

    products[index] = updatedProduct;
    const success = await saveProductsStore(products);

    if (!success) {
      return NextResponse.json(
        { error: "Failed to update product in storage." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product updated successfully!",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("PUT Product API Error:", error);
    return NextResponse.json(
      { error: "Failed to update product." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const resolvedParams = await params;
    const id = decodeURIComponent(resolvedParams.id);

    const products = await getProductsStore();
    const filteredProducts = products.filter((p) => p.id !== id);

    if (filteredProducts.length === products.length) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const success = await saveProductsStore(filteredProducts);

    if (!success) {
      return NextResponse.json(
        { error: "Failed to delete product from storage." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE Product API Error:", error);
    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}
