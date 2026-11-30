
import { sql, type Kysely } from "kysely";

export async function up(db: Kysely<unknown>): Promise<void> {
    await db.schema
        .createTable("portfolios")
        .addColumn("portfolio_id", "uuid", (col) =>
            col.primaryKey().defaultTo(sql`gen_random_uuid()`)
        )
        .addColumn("user_id", "uuid", (col) =>
            col.notNull()
                .references("users.user_id")
                .onDelete("restrict")
        )
        .addColumn("stock_id", "uuid", (col) =>
            col.notNull()
                .references("stocks.stock_id")
                .onDelete("restrict")
        )
        .addColumn("quantity", "integer", (col) =>
            col.notNull().defaultTo(0)
        )
        .addColumn("reserved_quantity", "integer", (col) =>
            col.notNull().defaultTo(0)
        )
        .addColumn("average_buy_price", sql`numeric(20, 2)`, (col) =>
            col.notNull().defaultTo(0)
        )
        .addColumn("created_at", "timestamptz", (col) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn("updated_at", "timestamptz", (col) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addUniqueConstraint(
            "portfolios_user_id_stock_id_unique",
            ["user_id", "stock_id"]
        )
        .addCheckConstraint(
            "portfolios_quantity_check",
            sql`quantity >= 0`
        )
        .addCheckConstraint(
            "portfolios_reserved_quantity_check",
            sql`reserved_quantity >= 0 AND reserved_quantity <= quantity`
        )
        .addCheckConstraint(
            "portfolios_average_buy_price_check",
            sql`average_buy_price >= 0`
        )
        .execute();

    await db.schema
        .createIndex("portfolios_user_id_idx")
        .on("portfolios")
        .column("user_id")
        .execute();

    await db.schema
        .createIndex("portfolios_stock_id_idx")
        .on("portfolios")
        .column("stock_id")
        .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
    await db.schema
        .dropTable("portfolios")
        .ifExists()
        .execute();
}
