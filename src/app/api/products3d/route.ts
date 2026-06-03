import { NextResponse } from "next/server";
import { getProducts3D, saveProducts3D, Product3D } from "@/lib/db";

export async function GET() {
  try {
    const products = await getProducts3D();
    return NextResponse.json(products);
  } catch {
    return NextResponse.json({ error: "Failed to read products" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const products = await getProducts3D();

    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    // Check for duplicate slug
    if (products.some((product: Product3D) => product.slug === slug)) {
      return NextResponse.json({ error: "A product with this slug already exists." }, { status: 400 });
    }

    const newProduct: Product3D = {
      id: Math.random().toString(36).substring(2, 9),
      slug,
      title: body.title || "Untitled Product",
      description: body.description || "",
      price: Number(body.price) || 0,
      quantity: Number(body.quantity) || 0,
      deliveryTime: body.deliveryTime || "3-5 business days",
      image: body.image || "/images/project-placeholder.jpg",
      images: Array.isArray(body.images) ? body.images : [],
      material: body.material || "PLA Tough (FDM)"
    };

    products.unshift(newProduct);
    await saveProducts3D(products);

    return NextResponse.json(newProduct, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, ...updatedData } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing product ID" }, { status: 400 });
    }

    const products = await getProducts3D();
    const index = products.findIndex((product: Product3D) => product.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const slug = updatedData.slug || updatedData.title?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || products[index].slug;

    const updatedProduct: Product3D = {
      ...products[index],
      title: updatedData.title ?? products[index].title,
      slug,
      description: updatedData.description ?? products[index].description,
      price: updatedData.price !== undefined ? Number(updatedData.price) : products[index].price,
      quantity: updatedData.quantity !== undefined ? Number(updatedData.quantity) : products[index].quantity,
      deliveryTime: updatedData.deliveryTime ?? products[index].deliveryTime,
      image: updatedData.image ?? products[index].image,
      images: Array.isArray(updatedData.images) ? updatedData.images : products[index].images || [],
      material: updatedData.material ?? products[index].material
    };

    // If slug has changed, make sure new slug is unique
    if (updatedProduct.slug !== products[index].slug && products.some((product: Product3D) => product.slug === updatedProduct.slug)) {
      return NextResponse.json({ error: "A product with the new slug already exists" }, { status: 400 });
    }

    products[index] = updatedProduct;
    await saveProducts3D(products);

    return NextResponse.json(updatedProduct);
  } catch {
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing product ID" }, { status: 400 });
    }

    const products = await getProducts3D();
    const filteredProducts = products.filter((product: Product3D) => product.id !== id);

    if (products.length === filteredProducts.length) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await saveProducts3D(filteredProducts);
    return NextResponse.json({ success: true, message: "Product deleted successfully" });
  } catch {
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
