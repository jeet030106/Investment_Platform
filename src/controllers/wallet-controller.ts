import type { Request, Response, NextFunction } from "express";
import { WalletService } from "../services/index.js";
import { isValidAmount, isValidUuid } from "../utils/validators.js";

const walletService = new WalletService();

export const deposit = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.user_id;
        const { amount } = req.body ?? {};

        if (!userId || !isValidUuid(userId)) {
            res.status(400).json({ message: "A valid userId is required" });
            return;
        }

        if (amount === undefined || amount === null || amount === "") {
            res.status(400).json({ message: "Amount is required" });
            return;
        }

        if (!isValidAmount(amount)) {
            res.status(400).json({
                message: "Amount must be greater than zero and have at most 2 decimal places",
            });
            return;
        }

        const wallet = await walletService.deposit(userId, amount);

        res.status(200).json(wallet);
    } catch (error) {
        next(error);
    }
};

export const withdraw = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.user_id;
        const { amount } = req.body ?? {};

        if (!userId || !isValidUuid(userId)) {
            res.status(400).json({ message: "A valid userId is required" });
            return;
        }

        if (amount === undefined || amount === null || amount === "") {
            res.status(400).json({ message: "Amount is required" });
            return;
        }

        if (!isValidAmount(amount)) {
            res.status(400).json({
                message: "Amount must be greater than zero and have at most 2 decimal places",
            });
            return;
        }

        const wallet = await walletService.withdraw(userId, amount);

        res.status(200).json(wallet);
    } catch (error) {
        next(error);
    }
}

export const getWallet = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.user_id;

        if (!userId || !isValidUuid(userId)) {
            res.status(400).json({
                message: "Invalid user ID",
            });
            return;
        }

        const wallet = await walletService.getWallet(userId);

        res.status(200).json(wallet);
    } catch (error) {
        next(error);
    }
};

export const getWalletHistory = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.user_id;
        const { walletId } = req.params;

        const limit = Number(req.query.limit ?? 20);
        const offset = Number(req.query.offset ?? 0);

        if (!userId || !isValidUuid(userId)) {
            res.status(400).json({
                message: "Invalid user ID",
            });
            return;
        }

        if (typeof walletId !== "string" || !isValidUuid(walletId)) {
            res.status(400).json({
                message: "Invalid wallet ID",
            });
            return;
        }

        if (
            !Number.isInteger(limit) ||
            !Number.isInteger(offset) ||
            limit < 1 ||
            limit > 100 ||
            offset < 0
        ) {
            res.status(400).json({
                message: "Invalid pagination parameters",
            });
            return;
        }

        const transactions = await walletService.getWalletHistory(
            walletId,
            userId,
            limit,
            offset
        );

        res.status(200).json(transactions);
    } catch (error) {
        next(error);
    }
};