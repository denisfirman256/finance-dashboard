import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { customers } from "@/db/schema";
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
      conditions.push(eq(customers.companyId, companyId));
    }

    if (isActive === "true" || isActive === "false") {
      conditions.push(eq(customers.isActive, isActive === "true"));
    }

    if (searchTerm) {
      conditions.push(
        or(
          ilike(customers.name, `%${searchTerm}%`),
          ilike(customers.contactPerson, `%${searchTerm}%`),
          ilike(customers.email, `%${searchTerm}%`),
          ilike(customers.phone, `%${searchTerm}%`)
        )
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const result = await db
      .select({
        id: customers.id,
        name: customers.name,
        contactPerson: customers.contactPerson,
        email: customers.email,
        phone: customers.phone,
        address: customers.address,
        taxId: customers.taxId,
        creditLimit: customers.creditLimit,
        paymentTerms: customers.paymentTerms,
        isActive: customers.isActive,
        createdAt: customers.createdAt,
        updatedAt: customers.updatedAt,
      })
      .from(customers)
      .where(whereClause)
      .orderBy(desc(customers.createdAt));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Customers API error:", error);
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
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
      creditLimit,
      paymentTerms,
      isActive = true,
    } = body;

    const newCustomer = await db.insert(customers).values({
      companyId,
      name,
      contactPerson,
      email,
      phone,
      address,
      taxId,
      creditLimit: creditLimit || 0,
      paymentTerms: paymentTerms || 0,
      isActive,
    }).returning();

    return NextResponse.json(newCustomer[0], { status: 201 });
  } catch (error) {
    console.error("Create customer error:", error);
    return NextResponse.json({ error: "Failed to create customer" }, { status: 500 });
  }
}
