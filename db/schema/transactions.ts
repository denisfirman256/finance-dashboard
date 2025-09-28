import { pgTable, uuid, varchar, text, timestamp, date, decimal, pgEnum } from "drizzle-orm/pg-core";
import { companies } from "./companies";
import { accounts } from "./accounts";
import { categories } from "./categories";
import { vendors } from "./vendors";
import { customers } from "./customers";
import { users } from "./users";

export const transactionTypeEnum = pgEnum("transaction_type", ["income", "expense", "transfer"]);
export const transactionStatusEnum = pgEnum("transaction_status", ["pending", "approved", "rejected", "completed"]);

export const transactions = pgTable("transactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  referenceNumber: varchar("reference_number", { length: 100 }).unique(),
  type: transactionTypeEnum("type").notNull(),
  amount: decimal("amount", { precision: 15, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).default("IDR"),
  transactionDate: date("transaction_date").notNull(),
  description: text("description"),
  status: transactionStatusEnum("status").default("pending"),
  
  // Foreign keys
  fromAccountId: uuid("from_account_id").references(() => accounts.id),
  toAccountId: uuid("to_account_id").references(() => accounts.id),
  categoryId: uuid("category_id").references(() => categories.id),
  vendorId: uuid("vendor_id").references(() => vendors.id),
  customerId: uuid("customer_id").references(() => customers.id),
  
  // Audit fields
  createdBy: uuid("created_by").references(() => users.id),
  approvedBy: uuid("approved_by").references(() => users.id),
  approvedAt: timestamp("approved_at"),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
