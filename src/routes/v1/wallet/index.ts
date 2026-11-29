// routes/watchlist-routes.ts
import { Router } from "express";
import {
   deposit, withdraw
} from "../../../controllers/index.js";
import { authMiddleware } from "../../../middleware/auth-middleware.js";
const router = Router();

router.use(authMiddleware);


router.post("/deposit", deposit);
router.post("/withdraw", withdraw);

export default router;