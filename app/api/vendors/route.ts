import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { vendors } from "@/db/schema";
import { eq, and, desc, ilike, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId");
    const searchTerm = searchParams.get("search");
    const isActive = searchParams.get("isActive");

    // Build query conditions
    const conditions = [];

    if (companyId) {
      conditions.push(eq(vendors.companyId, companyId));
    }

    if (isActive === "true" || isActive === "false") {
      conditions.push(eq(vendors.isActive, isActive === "true"));
    }

    if (searchTerm) {
      conditions.push(
        or(
          ilike(vendors.name, `%${searchTerm}%`),
          ilike(vendors.contactPerson, `%${searchTerm}%`),
          ilike(vendors.email, `%${searchTerm}%`),
          ilike(vendors.phone, `%${searchTerm}%`)
        )
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const result = await db
      .select({
        id: vendors.id,
        name: vendors.name,
        contactPerson: vendors.contactPerson,
        email: vendors.email,
        phone: vendors.phone,
        address: vendors.address,
        taxId: vendors.taxId,
        paymentTerms: vendors.paymentTerms,
        isActive: vendors.isActive,
        createdAt: vendors.createdAt,
        updatedAt: vendors.updatedAt,
      })
      .from(vendors)
      .where(whereClause)
      .orderBy(desc(vendors.createdAt));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Vendors API error:", error);
    return NextResponse.json({ error: "Failed to fetch vendors" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      companyId,
      name,
      contactPerson,
      email,
      phone,
      address,
      taxId,
      paymentTerms,
      isActive = true,
    } = body;

    const newVendor = await db.insert(vendors).values({
      companyId,
      name,
      contactPerson,
      email,
      phone,
      address,
      taxId,
      paymentTerms: paymentTerms || 0,
      isActive,
    }).returning();

    return NextResponse.json(newVendor[0], { status: 201 });
  } catch (error) {
    console.error("Create vendor error:", error);
    return NextResponse.json({ error: "Failed to create vendor" }, { status: 500 });
  }
}
