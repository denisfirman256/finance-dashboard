import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { transactions, transactionItems, accounts, categories, vendors, customers } from "@/db/schema";
import { eq, and, desc, sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const companyId = searchParams.get("companyId");
    const type = searchParams.get("type");
    const status = searchParams.get("status");
    const limit = searchParams.get("limit");

    // Build SQL query dynamically
    let sqlQuery = `
      SELECT 
        t.id,
        t.reference_number,
        t.type,
        t.amount,
        t.currency,
        t.transaction_date,
        t.description,
        t.status,
        t.created_at,
        json_build_object(
          'id', c.id,
          'name', c.name,
          'type', c.type
        ) as category,
        json_build_object(
          'id', v.id,
          'name', v.name
        ) as vendor,
        json_build_object(
          'id', cu.id,
          'name', cu.name
        ) as customer
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      LEFT JOIN vendors v ON t.vendor_id = v.id
      LEFT JOIN customers cu ON t.customer_id = cu.id
    `;

    const conditions = [];
    const params: any[] = [];
    let paramIndex = 1;

    if (companyId) {
      conditions.push(`t.company_id = $${paramIndex}`);
      params.push(companyId);
      paramIndex++;
    }

    if (type && (type === 'income' || type === 'expense' || type === 'transfer')) {
      conditions.push(`t.type = $${paramIndex}`);
      params.push(type);
      paramIndex++;
    }

    if (status && (status === 'pending' || status === 'approved' || status === 'rejected' || status === 'completed')) {
      conditions.push(`t.status = $${paramIndex}`);
      params.push(status);
      paramIndex++;
    }

    if (conditions.length > 0) {
      sqlQuery += ' WHERE ' + conditions.join(' AND ');
    }

    sqlQuery += ' ORDER BY t.created_at DESC';

    if (limit) {
      sqlQuery += ` LIMIT ${parseInt(limit)}`;
    }

    const result = await db.execute(sql.raw(sqlQuery));
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("Transactions API error:", error);
    return NextResponse.json({ error: "Failed to fetch transactions" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      companyId,
      referenceNumber,
      type,
      amount,
      currency,
      transactionDate,
      description,
      categoryId,
      vendorId,
      customerId,
      fromAccountId,
      toAccountId,
      createdBy,
      items
    } = body;

    const newTransaction = await db.insert(transactions).values({
      companyId,
      referenceNumber,
      type,
      amount,
      currency: currency || "IDR",
      transactionDate,
      description,
      categoryId,
      vendorId,
      customerId,
      fromAccountId,
      toAccountId,
      createdBy,
      status: "pending",
    }).returning();

    // Insert transaction items if provided
    if (items && items.length > 0) {
      const transactionItemsData = items.map((item: { accountId: string; amount: number; type: string; description?: string; taxAmount?: number; taxRate?: number }) => ({
        transactionId: newTransaction[0].id,
        accountId: item.accountId,
        amount: item.amount,
        type: item.type,
        description: item.description,
        taxAmount: item.taxAmount || 0,
        taxRate: item.taxRate || 0,
      }));

      await db.insert(transactionItems).values(transactionItemsData);
    }

    return NextResponse.json(newTransaction[0], { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create transaction" }, { status: 500 });
  }
}
