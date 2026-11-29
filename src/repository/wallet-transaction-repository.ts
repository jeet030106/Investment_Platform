import db from "../database/database.js";
import type { CreateWalletTransactionData, UpdateWalletTransactionData } from "../model/wallet-model.js";

export class WalletTransactionRepository {
    async getAll(walletId: string, limit: number, offset: number) {
        return db
            .selectFrom("wallet_transactions")
            .selectAll()
            .where("wallet_id", "=", walletId)
            .orderBy("created_at", "desc")
            .limit(limit)
            .offset(offset)
            .execute();
    }

    async getById(walletTransactionId: string, walletId: string) {
        return db
            .selectFrom("wallet_transactions")
            .selectAll()
            .where("wallet_transaction_id", "=", walletTransactionId)
            .where("wallet_id", "=", walletId)
            .executeTakeFirst();
    }

    async create(data: CreateWalletTransactionData) {
        return db
            .insertInto("wallet_transactions")
            .values(data)
            .returningAll()
            .executeTakeFirstOrThrow();
    }

    async update(
        walletTransactionId: string,
        walletId: string,
        data: UpdateWalletTransactionData
    ) {
        return db
            .updateTable("wallet_transactions")
            .set(data)
            .where("wallet_transaction_id", "=", walletTransactionId)
            .where("wallet_id", "=", walletId)
            .returningAll()
            .executeTakeFirst();
    }

    async delete(walletTransactionId: string, walletId: string) {
        return db
            .deleteFrom("wallet_transactions")
            .where("wallet_transaction_id", "=", walletTransactionId)
            .where("wallet_id", "=", walletId)
            .returningAll()
            .executeTakeFirst();
    }
}