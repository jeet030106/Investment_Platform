
export interface CreatePortfolioData {
    user_id: string;
    stock_id: string;
    quantity?: number;
    reserved_quantity?: number;
    average_buy_price: number | string;
}

export interface UpdatePortfolioData {
    quantity?: number;
    reserved_quantity?: number;
    average_buy_price?: number | string;
}
