import { ColumnType } from "kysely";

export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
    ? ColumnType<S, I | undefined, U>
    : ColumnType<T, T | undefined, T>;

export type Timestamp = ColumnType<Date, Date | string, Date | string>;

export interface Users {
    user_id: Generated<string>;
    user_name: string;
    email: string;
    password: string;
    created_at: Generated<Timestamp>;
    updated_at: Generated<Timestamp>;
};

export interface Stocks {
    stock_id: Generated<string>;
    symbol: string;
    company_name: string;
    exchange: string;
    is_active: Generated<boolean>;
    created_at: Generated<Timestamp>;
    updated_at: Generated<Timestamp>;
}

export interface StockPrices {
    price_id: Generated<string>;
    stock_id: string;
    price: ColumnType<string, number | string, number | string>;
    recorded_at: Generated<Timestamp>;
    source: string;
    created_at: Generated<Timestamp>;
}

export interface Watchlists {
    watchlist_id: Generated<string>;
    user_id: string;
    name: string;
    created_at: Generated<Timestamp>;
}

export interface Watchlists {
    watchlist_id: Generated<string>;
    user_id: string;
    name: string;
    created_at: Generated<Timestamp>;
}

export interface WatchlistStocks {
    watchlist_stock_id: Generated<string>;
    watchlist_id: string;
    stock_id: string;
}

export const walletTransactionStatuses = [
    "pending",
    "completed",
    "failed",
] as const;

export type WalletTransactionStatus =
    (typeof walletTransactionStatuses)[number];

export const walletTransactionTypes = [
    "deposit",
    "withdrawal",
    "order_reserve",
    "order_release",
    "trade_debit",
    "trade_credit",
] as const;

export type WalletTransactionType =
    (typeof walletTransactionTypes)[number];

export interface Wallets {
    wallet_id: Generated<string>;
    user_id: string;
    currency: string;
    balance: ColumnType<string, number | string, number | string>;
    reserved_balance: ColumnType<string, number | string, number | string>;
    created_at: Generated<Timestamp>;
    updated_at: Generated<Timestamp>;
}

export interface WalletTransactions {
    wallet_transaction_id: Generated<string>;
    wallet_id: string;
    type: WalletTransactionType;
    amount: ColumnType<string, number | string, number | string>;
    status: Generated<WalletTransactionStatus>;
    reference_id: string | null;
    description: string | null;
    created_at: Generated<Timestamp>;
}

// -- Step 3 -- 
// Create an interface that will be representing the structure of the DB
export interface Database {
    "users": Users,
    "stocks": Stocks,
    "stock_prices": StockPrices,
    "watchlists": Watchlists,
    "watchlist_stocks": WatchlistStocks
    "wallets": Wallets,
    "wallet_transactions": WalletTransactions
}