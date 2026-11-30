
import { PortfolioRepository } from "../repository/index.js";
import type {
    CreatePortfolioData,
    UpdatePortfolioData,
} from "../model/portfolio-model.js";

export class PortfolioService {
    private portfolioRepository = new PortfolioRepository();

    async getPortfolio(userId: string) {
        const portfolios =
            await this.portfolioRepository.getAllByUserId(userId);

        return portfolios.map((portfolio) => ({
            ...portfolio,
            available_quantity:
                portfolio.quantity - portfolio.reserved_quantity,
        }));
    }

    async getHolding(userId: string, stockId: string) {
        const portfolio =
            await this.portfolioRepository.getByUserIdAndStockId(
                userId,
                stockId
            );

        if (!portfolio) {
            throw new Error("Portfolio holding not found");
        }

        return {
            ...portfolio,
            available_quantity:
                portfolio.quantity - portfolio.reserved_quantity,
        };
    }

    async createHolding(data: CreatePortfolioData) {
        return this.portfolioRepository.create(data);
    }

    async updateHolding(
        portfolioId: string,
        data: UpdatePortfolioData
    ) {
        return this.portfolioRepository.update(portfolioId, data);
    }

    async deleteEmptyHolding(portfolioId: string, userId: string) {
        const portfolio =
            await this.portfolioRepository.getById(portfolioId, userId);

        if (!portfolio) {
            throw new Error("Portfolio holding not found");
        }

        if (
            portfolio.quantity !== 0 ||
            portfolio.reserved_quantity !== 0
        ) {
            throw new Error("Cannot delete a non-empty portfolio");
        }

        return this.portfolioRepository.delete(portfolioId, userId);
    }
}
