
import db from "../database/database.js";
import type {
    CreatePortfolioData,
    UpdatePortfolioData,
} from "../model/portfolio-model.js";

export class PortfolioRepository {
    async getAllByUserId(userId: string) {
        return db
            .selectFrom("portfolios")
            .selectAll()
            .where("user_id", "=", userId)
            .orderBy("created_at", "desc")
            .execute();
    }

    async getByUserIdAndStockId(userId: string, stockId: string) {
        return db
            .selectFrom("portfolios")
            .selectAll()
            .where("user_id", "=", userId)
            .where("stock_id", "=", stockId)
            .executeTakeFirst();
    }

    async getById(portfolioId: string, userId: string) {
        return db
            .selectFrom("portfolios")
            .selectAll()
            .where("portfolio_id", "=", portfolioId)
            .where("user_id", "=", userId)
            .executeTakeFirst();
    }

    async create(data: CreatePortfolioData) {
        return db
            .insertInto("portfolios")
            .values(data)
            .returningAll()
            .executeTakeFirstOrThrow();
    }

    async update(portfolioId: string, data: UpdatePortfolioData) {
        return db
            .updateTable("portfolios")
            .set(data)
            .where("portfolio_id", "=", portfolioId)
            .returningAll()
            .executeTakeFirst();
    }

    async delete(portfolioId: string, userId: string) {
        return db
            .deleteFrom("portfolios")
            .where("portfolio_id", "=", portfolioId)
            .where("user_id", "=", userId)
            .where("quantity", "=", 0)
            .where("reserved_quantity", "=", 0)
            .returningAll()
            .executeTakeFirst();
    }
}
