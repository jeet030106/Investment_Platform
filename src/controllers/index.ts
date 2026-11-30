export { register, login } from "./auth-controller.js";
export { createUser, getUser } from "./user-controller.js";
export { searchStocks, listStocks, getStockDetails } from "./stock-controller.js"
export { getPriceHistory } from "./stock-price-controller.js"
export {getAllWatchlists,getWatchlistById,createWatchlist,updateWatchlist,deleteWatchlist,addStocksToWatchlist,removeStocksFromWatchlist,
} from "./watchlist-controller.js";
export { deposit, withdraw, getWallet, getWalletHistory } from "./wallet-controller.js";
export { getPortfolio, getHolding } from "./portfolio-controller.js";