import { pgTable, uuid, timestamp, date, decimal, integer } from "drizzle-orm/pg-core";
import { assets } from "./assets";

export const assetDepreciations = pgTable("asset_depreciations", {
  id: uuid("id").primaryKey().defaultRandom(),
  assetId: uuid("asset_id").notNull().references(() => assets.id, { onDelete: "cascade" }),
  depreciationDate: date("depreciation_date").notNull(),
  depreciationAmount: decimal("depreciation_amount", { precision: 15, scale: 2 }).notNull(),
  accumulatedDepreciation: decimal("accumulated_depreciation", { precision: 15, scale: 2 }).notNull(),
  remainingValue: decimal("remaining_value", { precision: 15, scale: 2 }).notNull(),
  fiscalYear: integer("fiscal_year").notNull(),
  fiscalMonth: integer("fiscal_month").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
