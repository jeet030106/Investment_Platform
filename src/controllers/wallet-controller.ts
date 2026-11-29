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
};