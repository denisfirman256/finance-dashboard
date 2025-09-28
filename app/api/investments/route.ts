import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { investments } from "@/db/schema";
import { eq, and, desc, ilike, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId");
    const searchTerm = searchParams.get("search");
    const type = searchParams.get("type");
    const riskLevel = searchParams.get("riskLevel");
    const status = searchParams.get("status");

    // Build query conditions
    const conditions = [];

    if (companyId) {
      conditions.push(eq(investments.companyId, companyId));
    }

    if (type && (type === 'stock' || type === 'bond' || type === 'mutual_fund' || type === 'real_estate' || type === 'crypto')) {
      conditions.push(eq(investments.type, type));
    }

    if (riskLevel && (riskLevel === 'low' || riskLevel === 'medium' || riskLevel === 'high')) {
      conditions.push(eq(investments.riskLevel, riskLevel));
    }

    if (status && (status === 'active' || status === 'sold' || status === 'matured')) {
      conditions.push(eq(investments.status, status));
    }

    if (searchTerm) {
      conditions.push(
        or(
          ilike(investments.name, `%${searchTerm}%`),
          ilike(investments.symbol, `%${searchTerm}%`),
          ilike(investments.description, `%${searchTerm}%`)
        )
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const result = await db
      .select({
        id: investments.id,
        name: investments.name,
        type: investments.type,
        symbol: investments.symbol,
        description: investments.description,
        categoryId: investments.categoryId,
        initialInvestment: investments.initialInvestment,
        currentValue: investments.currentValue,
        acquisitionDate: investments.acquisitionDate,
        quantity: investments.quantity,
        currency: investments.currency,
        riskLevel: investments.riskLevel,
        status: investments.status,
        createdAt: investments.createdAt,
        updatedAt: investments.updatedAt,
      })
      .from(investments)
      .where(whereClause)
      .orderBy(desc(investments.createdAt));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Investments API error:", error);
    return NextResponse.json({ error: "Failed to fetch investments" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      companyId,
      name,
      type,
      symbol,
      description,
      categoryId,
      initialInvestment,
      currentValue,
      acquisitionDate,
      quantity,
      currency = "IDR",
      riskLevel,
      status = "active",
    } = body;

    const newInvestment = await db.insert(investments).values({
      companyId,
      name,
      type,
      symbol,
      description,
      categoryId,
      initialInvestment,
      currentValue: currentValue || initialInvestment,
      acquisitionDate,
      quantity,
      currency,
      riskLevel,
      status,
    }).returning();

    return NextResponse.json(newInvestment[0], { status: 201 });
  } catch (error) {
    console.error("Create investment error:", error);
    return NextResponse.json({ error: "Failed to create investment" }, { status: 500 });
  }
}
