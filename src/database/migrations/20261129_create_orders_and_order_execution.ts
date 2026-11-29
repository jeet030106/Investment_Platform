import { sql, type Kysely } from "kysely";

export const orderTypes = [
    "market",
    "limit",
] as const;

export type OrderType = (typeof orderTypes)[number];

export const orderSides = [
    "buy",
    "sell",
] as const;

export type OrderSide = (typeof orderSides)[number];

export const orderStatuses = [
    "pending",
    "open",
    "partially_filled",
    "filled",
    "cancelled",
    "rejected",
    "expired",
] as const;

export type OrderStatus = (typeof orderStatuses)[number];

export const orderValidities = [
    "day",
    "gtc",
] as const;

export type OrderValidity = (typeof orderValidities)[number];

export async function up(db: Kysely<unknown>): Promise<void> {
    const orderTypeEnumValues = sql.join(
        orderTypes.map((type) => sql.lit(type))
    );

    const orderSideEnumValues = sql.join(
        orderSides.map((side) => sql.lit(side))
    );

    const orderStatusEnumValues = sql.join(
        orderStatuses.map((status) => sql.lit(status))
    );

    const orderValidityEnumValues = sql.join(
        orderValidities.map((validity) => sql.lit(validity))
    );

    // Create PostgreSQL enums

    await sql`
        CREATE TYPE order_type AS ENUM (${orderTypeEnumValues});
    `.execute(db);

    await sql`
        CREATE TYPE order_side AS ENUM (${orderSideEnumValues});
    `.execute(db);

    await sql`
        CREATE TYPE order_status AS ENUM (${orderStatusEnumValues});
    `.execute(db);

    await sql`
        CREATE TYPE order_validity AS ENUM (${orderValidityEnumValues});
    `.execute(db);

    // Orders table

    await db.schema
        .createTable("orders")
        .addColumn("order_id", "uuid", (col) =>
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
        .addColumn("order_type", sql`order_type`, (col) =>
            col.notNull()
        )
        .addColumn("side", sql`order_side`, (col) =>
            col.notNull()
        )
        .addColumn("quantity", "integer", (col) =>
            col.notNull()
        )
        .addColumn("filled_quantity", "integer", (col) =>
            col.notNull().defaultTo(0)
        )
        .addColumn("price", sql`numeric(20, 2)`)
        .addColumn("average_price", sql`numeric(20, 2)`)
        .addColumn("status", sql`order_status`, (col) =>
            col.notNull().defaultTo("pending")
        )
        .addColumn("validity", sql`order_validity`, (col) =>
            col.notNull().defaultTo("day")
        )
        .addColumn("created_at", "timestamptz", (col) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn("updated_at", "timestamptz", (col) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addColumn("expires_at", "timestamptz")
        .addCheckConstraint(
            "orders_quantity_check",
            sql`quantity > 0`
        )
        .addCheckConstraint(
            "orders_filled_quantity_check",
            sql`filled_quantity >= 0 AND filled_quantity <= quantity`
        )
        .addCheckConstraint(
            "orders_price_check",
            sql`price IS NULL OR price > 0`
        )
        .addCheckConstraint(
            "orders_average_price_check",
            sql`average_price IS NULL OR average_price > 0`
        )
        .addCheckConstraint(
            "orders_limit_price_check",
            sql`
                (order_type = 'market' AND price IS NULL)
                OR
                (order_type = 'limit' AND price IS NOT NULL)
            `
        )
        .execute();

    // Order executions table

    await db.schema
        .createTable("order_executions")
        .addColumn("execution_id", "uuid", (col) =>
            col.primaryKey().defaultTo(sql`gen_random_uuid()`)
        )
        .addColumn("order_id", "uuid", (col) =>
            col.notNull()
                .references("orders.order_id")
                .onDelete("restrict")
        )
        .addColumn("quantity", "integer", (col) =>
            col.notNull()
        )
        .addColumn("price", sql`numeric(20, 2)`, (col) =>
            col.notNull()
        )
        .addColumn("executed_at", "timestamptz", (col) =>
            col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`)
        )
        .addCheckConstraint(
            "order_executions_quantity_check",
            sql`quantity > 0`
        )
        .addCheckConstraint(
            "order_executions_price_check",
            sql`price > 0`
        )
        .execute();

    // Indexes

    await db.schema
        .createIndex("orders_user_id_created_at_idx")
        .on("orders")
        .columns(["user_id", "created_at"])
        .execute();

    await db.schema
        .createIndex("orders_stock_id_status_idx")
        .on("orders")
        .columns(["stock_id", "status"])
        .execute();

    await sql`
        CREATE INDEX orders_order_book_idx
        ON orders (stock_id, side, price, created_at)
        WHERE status IN ('open', 'partially_filled');
    `.execute(db);

    await db.schema
        .createIndex("order_executions_order_id_idx")
        .on("order_executions")
        .column("order_id")
        .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
    await db.schema
        .dropTable("order_executions")
        .ifExists()
        .execute();

    await db.schema
        .dropTable("orders")
        .ifExists()
        .execute();

    await sql`DROP TYPE IF EXISTS order_validity;`.execute(db);
    await sql`DROP TYPE IF EXISTS order_status;`.execute(db);
    await sql`DROP TYPE IF EXISTS order_side;`.execute(db);
    await sql`DROP TYPE IF EXISTS order_type;`.execute(db);
}