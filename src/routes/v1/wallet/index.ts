// routes/watchlist-routes.ts
import { Router } from "express";
import {
   deposit, withdraw, getWallet, getWalletHistory
} from "../../../controllers/index.js";
import { authMiddleware } from "../../../middleware/auth-middleware.js";
const router = Router();

router.use(authMiddleware);

router.get("/", getWallet);
router.get("/:walletId/transactions", getWalletHistory);
router.post("/deposit", deposit);
router.post("/withdraw", withdraw);

export default router;