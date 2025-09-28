import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { companies } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const allCompanies = await db.select().from(companies);
    return NextResponse.json(allCompanies);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch companies" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, legalName, taxId, address, phone, email, website, currency, fiscalYearStart, logoUrl } = body;

    const newCompany = await db.insert(companies).values({
      name,
      legalName,
      taxId,
      address,
      phone,
      email,
      website,
      currency: currency || "IDR",
      fiscalYearStart: fiscalYearStart || "2024-01-01",
      logoUrl,
    }).returning();

    return NextResponse.json(newCompany[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create company" }, { status: 500 });
  }
}
