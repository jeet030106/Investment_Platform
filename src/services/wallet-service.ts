import {
    WalletRepository,
    WalletTransactionRepository,
} from "../repository/index.js";
import { isValidAmount } from "../utils/validators.js";

export class WalletService {
    private readonly walletRepository = new WalletRepository();
    private readonly walletTransactionRepository = new WalletTransactionRepository();


    async deposit(userId: string, amount: string | number) {
        if (!isValidAmount(amount)) {
            throw new Error("Amount must be greater than zero and have at most 2 decimal places");
        }

        const wallet = await this.walletRepository.getByUserId(userId);

        if (!wallet) {
            throw new Error("Wallet not found");
        }

        await this.walletTransactionRepository.create({
            wallet_id: wallet.wallet_id,
            type: "deposit",
            amount,
            status: "completed",
            reference_id: null,
            description: "Wallet deposit",
        });

        const updatedWallet = await this.walletRepository.update(
            wallet.wallet_id,
            userId,
            {
                balance: Number(wallet.balance) + Number(amount),
            }
        );

        if (!updatedWallet) {
            throw new Error("Wallet update failed");
        }

        return updatedWallet;
    }

    async withdraw(userId: string, amount: string | number) {
        if (!isValidAmount(amount)) {
            throw new Error("Amount must be greater than zero and have at most 2 decimal places");
        }

        const wallet = await this.walletRepository.getByUserId(userId);

        if (!wallet) {
            throw new Error("Wallet not found");
        }

        const availableBalance =
            Number(wallet.balance) - Number(wallet.reserved_balance);

        if (Number(amount) > availableBalance) {
            throw new Error("Insufficient available balance");
        }

        await this.walletTransactionRepository.create({
            wallet_id: wallet.wallet_id,
            type: "withdrawal",
            amount,
            status: "completed",
            reference_id: null,
            description: "Wallet withdrawal",
        });

        const updatedWallet = await this.walletRepository.update(
            wallet.wallet_id,
            userId,
            {
                balance: Number(wallet.balance) - Number(amount),
            }
        );

        if (!updatedWallet) {
            throw new Error("Wallet update failed");
        }

        return updatedWallet;
    }

    async initiateWallet(userId: string, currency: string) {
        return this.walletRepository.create({
            user_id: userId,
            currency,
            balance: "0",
            reserved_balance: "0",
        });
    }

    async getWallet(userId: string) {
        const wallet = await this.walletRepository.getByUserId(userId);

        if (!wallet) {
            throw new Error("Wallet not found");
        }

        const availableBalance =
            Number(wallet.balance) - Number(wallet.reserved_balance);

        return {
            ...wallet,
            available_balance: availableBalance,
        };
    }

    async getWalletHistory(
        walletId: string,
        userId: string,
        limit: number,
        offset: number
    ) {
        const wallet = await this.walletRepository.getById(walletId, userId);

        if (!wallet) {
            throw new Error("Wallet not found");
        }

        return this.walletTransactionRepository.getAll(
            walletId,
            limit,
            offset
        );
    }
}
