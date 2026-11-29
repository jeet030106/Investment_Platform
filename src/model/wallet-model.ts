
export interface CreateWalletData {
    user_id: string;
    currency: string;
    balance: number | string;
    reserved_balance: number | string;
}

export interface UpdateWalletData {
    currency?: string;
    balance?: number | string;
    reserved_balance?: number | string;
}

export type WalletTransactionType =
    | "deposit"
    | "withdrawal"
    | "order_reserve"
    | "order_release"
    | "trade_debit"
    | "trade_credit";

export type WalletTransactionStatus =
    | "pending"
    | "completed"
    | "failed";

export interface CreateWalletTransactionData {
    wallet_id: string;
    type: WalletTransactionType;
    amount: number | string;
    status: WalletTransactionStatus;
    reference_id: string | null;
    description: string | null;
}

export interface UpdateWalletTransactionData {
    type?: WalletTransactionType;
    amount?: number | string;
    status?: WalletTransactionStatus;
    reference_id?: string | null;
    description?: string | null;
}