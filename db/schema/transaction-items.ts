import { pgTable, uuid, text, timestamp, decimal, pgEnum } from "drizzle-orm/pg-core";
import { transactions } from "./transactions";
import { accounts } from "./accounts";

export const transactionItemTypeEnum = pgEnum("transaction_item_type", ["debit", "credit"]);

export const transactionItems = pgTable("transaction_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  transactionId: uuid("transaction_id").notNull().references(() => transactions.id, { onDelete: "cascade" }),
  accountId: uuid("account_id").notNull().references(() => accounts.id),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  type: transactionItemTypeEnum("type").notNull(),
  description: text("description"),
  taxAmount: decimal("tax_amount", { precision: 15, scale: 2 }).default("0.00"),
  taxRate: decimal("tax_rate", { precision: 5, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
