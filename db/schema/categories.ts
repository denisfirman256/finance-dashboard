import { pgTable, uuid, varchar, text, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { companies } from "./companies";

export const categoryTypeEnum = pgEnum("category_type", ["income", "expense", "asset", "investment"]);

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id").notNull().references(() => companies.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  type: categoryTypeEnum("type").notNull(),
  description: text("description"),
  color: varchar("color", { length: 7 }).default("#000000"),
  isActive: boolean("is_active").default(true),
  parentId: uuid("parent_id").references(() => categories.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
