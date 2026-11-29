import db from "../database/database.js";
import type { CreateWalletData, UpdateWalletData } from "../model/wallet-model.js";

export class WalletRepository {
    async getByUserId(userId: string) {
        return db
            .selectFrom("wallets")
            .selectAll()
            .where("user_id", "=", userId)
            .executeTakeFirst();
    }

    async getById(walletId: string, userId: string) {
        return db
            .selectFrom("wallets")
            .selectAll()
            .where("wallet_id", "=", walletId)
            .where("user_id", "=", userId)
            .executeTakeFirst();
    }

    async create(data: CreateWalletData) {
        return db
            .insertInto("wallets")
            .values(data)
            .returningAll()
            .executeTakeFirstOrThrow();
    }

    async update(
        walletId: string,
        userId: string,
        data: UpdateWalletData
    ) {
        return db
            .updateTable("wallets")
            .set(data)
            .where("wallet_id", "=", walletId)
            .where("user_id", "=", userId)
            .returningAll()
            .executeTakeFirst();
    }

    async delete(walletId: string, userId: string) {
        return db
            .deleteFrom("wallets")
            .where("wallet_id", "=", walletId)
            .where("user_id", "=", userId)
            .returningAll()
            .executeTakeFirst();
    }
}