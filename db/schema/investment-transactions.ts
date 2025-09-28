import { pgTable, uuid, varchar, text, timestamp, date, decimal, pgEnum } from "drizzle-orm/pg-core";
import { investments } from "./investments";
import { transactions } from "./transactions";

export const investmentTransactionTypeEnum = pgEnum("investment_transaction_type", ["buy", "sell", "dividend", "interest", "fee"]);

export const investmentTransactions = pgTable("investment_transactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  investmentId: uuid("investment_id").notNull().references(() => investments.id, { onDelete: "cascade" }),
  type: investmentTransactionTypeEnum("type").notNull(),
  transactionDate: date("transaction_date").notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  quantity: decimal("quantity", { precision: 15, scale: 6 }),
  pricePerUnit: decimal("price_per_unit", { precision: 15, scale: 6 }),
  fees: decimal("fees", { precision: 15, scale: 2 }).default("0.00"),
  taxes: decimal("taxes", { precision: 15, scale: 2 }).default("0.00"),
  description: text("description"),
  relatedTransactionId: uuid("related_transaction_id").references(() => transactions.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
