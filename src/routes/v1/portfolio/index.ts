
import { Router } from "express";
import {
    getPortfolio,
    getHolding,
} from "../../../controllers/index.js";
import { authMiddleware } from "../../../middleware/auth-middleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getPortfolio);
router.get("/:stockId", getHolding);

export default router;
