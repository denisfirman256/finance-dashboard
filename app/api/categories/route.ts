import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId");
    const type = searchParams.get("type");
    const isActive = searchParams.get("isActive");

    let query = db
      .select()
      .from(categories)
      .orderBy(desc(categories.createdAt));

    if (companyId) {
      query = query.where(eq(categories.companyId, companyId));
    }
    if (type) {
      query = query.where(eq(categories.type, type));
    }
    if (isActive !== null) {
      query = query.where(eq(categories.isActive, isActive === "true"));
    }

    const allCategories = await query;
    return NextResponse.json(allCategories);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      companyId,
      name,
      type,
      description,
      color,
      parentId
    } = body;

    const newCategory = await db.insert(categories).values({
      companyId,
      name,
      type,
      description,
      color: color || "#000000",
      parentId,
      isActive: true,
    }).returning();

    return NextResponse.json(newCategory[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
