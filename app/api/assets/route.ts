import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { assets, assetDepreciations, categories } from "@/db/schema";
import { eq, and, desc, ilike, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId");
    const searchTerm = searchParams.get("search");
    const status = searchParams.get("status");
    const categoryId = searchParams.get("categoryId");

    // Build query conditions
    const conditions = [];

    if (companyId) {
      conditions.push(eq(assets.companyId, companyId));
    }

    if (status && (status === 'active' || status === 'sold' || status === 'disposed' || status === 'maintenance')) {
      conditions.push(eq(assets.status, status));
    }

    if (categoryId) {
      conditions.push(eq(assets.categoryId, categoryId));
    }

    if (searchTerm) {
      conditions.push(
        or(
          ilike(assets.name, `%${searchTerm}%`),
          ilike(assets.description, `%${searchTerm}%`),
          ilike(assets.serialNumber, `%${searchTerm}%`)
        )
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const result = await db
      .select({
        id: assets.id,
        name: assets.name,
        description: assets.description,
        categoryId: assets.categoryId,
        acquisitionDate: assets.acquisitionDate,
        acquisitionCost: assets.acquisitionCost,
        currentValue: assets.currentValue,
        salvageValue: assets.salvageValue,
        depreciationMethod: assets.depreciationMethod,
        usefulLifeYears: assets.usefulLifeYears,
        status: assets.status,
        location: assets.location,
        serialNumber: assets.serialNumber,
        createdAt: assets.createdAt,
        updatedAt: assets.updatedAt,
      })
      .from(assets)
      .where(whereClause)
      .orderBy(desc(assets.createdAt));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Assets API error:", error);
    return NextResponse.json({ error: "Failed to fetch assets" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      companyId,
      name,
      description,
      categoryId,
      acquisitionDate,
      acquisitionCost,
      salvageValue,
      depreciationMethod,
      usefulLifeYears,
      status = "active",
      location,
      serialNumber,
    } = body;

    const newAsset = await db.insert(assets).values({
      companyId,
      name,
      description,
      categoryId,
      acquisitionDate,
      acquisitionCost,
      salvageValue: salvageValue || 0,
      currentValue: acquisitionCost, // Initial current value is acquisition cost
      depreciationMethod: depreciationMethod || "straight_line",
      usefulLifeYears: usefulLifeYears || 5,
      status,
      location,
      serialNumber,
    }).returning();

    return NextResponse.json(newAsset[0], { status: 201 });
  } catch (error) {
    console.error("Create asset error:", error);
    return NextResponse.json({ error: "Failed to create asset" }, { status: 500 });
  }
}
