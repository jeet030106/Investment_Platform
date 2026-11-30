
import type {
    Request,
    Response,
    NextFunction,
} from "express";
import { PortfolioService } from "../services/index.js";
import { isValidUuid } from "../utils/validators.js";

const portfolioService = new PortfolioService();

export async function getPortfolio(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const userId = req.user?.user_id;

        if (!isValidUuid(userId)) {
            return res.status(400).json({
                message: "Invalid user ID",
            });
        }

        const portfolio =
            await portfolioService.getPortfolio(userId);

        return res.status(200).json({
            message: "Portfolio fetched successfully",
            data: portfolio,
        });
    } catch (error) {
        next(error);
    }
}

export async function getHolding(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const userId = req.user?.user_id;
        const { stockId } = req.params;

        if (!isValidUuid(userId) || typeof stockId !== "string" || !isValidUuid(stockId)) {
            return res.status(400).json({
                message: "Invalid user ID or stock ID",
            });
        }

        const holding =
            await portfolioService.getHolding(userId, stockId);

        return res.status(200).json({
            message: "Portfolio holding fetched successfully",
            data: holding,
        });
    } catch (error) {
        next(error);
    }
}
