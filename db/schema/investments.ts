import { pgTable, uuid, varchar, text, timestamp, date, decimal, integer, pgEnum } from "drizzle-orm/pg-core";
import { companies } from "./companies";
import { categories } from "./categories";

export const investmentTypeEnum = pgEnum("investment_type", ["stock", "bond", "mutual_fund", "real_estate", "crypto"]);
export const riskLevelEnum = pgEnum("risk_level", ["low", "medium", "high"]);
export const investmentStatusEnum = pgEnum("investment_status", ["active", "sold", "matured"]);

export const investments = pgTable("investments", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  type: investmentTypeEnum("type").notNull(),
  symbol: varchar("symbol", { length: 50 }),
  description: text("description"),
  categoryId: uuid("category_id").references(() => categories.id),
  initialInvestment: decimal("initial_investment", { precision: 15, scale: 2 }).notNull(),
  currentValue: decimal("current_value", { precision: 15, scale: 2 }).notNull(),
  acquisitionDate: date("acquisition_date").notNull(),
  quantity: decimal("quantity", { precision: 15, scale: 6 }).default("1.00"),
  currency: varchar("currency", { length: 10 }).default("IDR"),
  riskLevel: riskLevelEnum("risk_level"),
  status: investmentStatusEnum("status").default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
