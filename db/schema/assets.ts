import { pgTable, uuid, varchar, text, timestamp, date, decimal, integer, pgEnum } from "drizzle-orm/pg-core";
import { companies } from "./companies";
import { categories } from "./categories";

export const depreciationMethodEnum = pgEnum("depreciation_method", ["straight_line", "declining_balance"]);
export const assetStatusEnum = pgEnum("asset_status", ["active", "sold", "disposed", "maintenance"]);

export const assets = pgTable("assets", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  categoryId: uuid("category_id").references(() => categories.id),
  acquisitionDate: date("acquisition_date").notNull(),
  acquisitionCost: decimal("acquisition_cost", { precision: 15, scale: 2 }).notNull(),
  currentValue: decimal("current_value", { precision: 15, scale: 2 }).notNull(),
  depreciationMethod: depreciationMethodEnum("depreciation_method").default("straight_line"),
  usefulLifeYears: integer("useful_life_years"),
  salvageValue: decimal("salvage_value", { precision: 15, scale: 2 }).default("0.00"),
  status: assetStatusEnum("status").default("active"),
  location: varchar("location", { length: 255 }),
  serialNumber: varchar("serial_number", { length: 100 }),
  barcode: varchar("barcode", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
