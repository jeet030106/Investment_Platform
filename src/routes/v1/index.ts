import { Router } from "express";
import { createUser, getUser } from "../../controllers/user-controller.js";
import authRouter from "./auth/index.js"
import stockRouter from "./stocks/index.js"
import watchlistRouter from "./watchlist/index.js"
import walletRouter from "./wallet/index.js"
import portfolioRouter from "./portfolio/index.js"
const router = Router();


// -- Step 10 --
// Now we define the routes of the API, when we hit /users - then createUser will be called with passed params
// And same for the /userId/:id will return the user with userId = id
router.post("/users", createUser);
router.get("/users/:id", getUser);

router.use("/auth", authRouter);
router.use("/stock", stockRouter)
router.use("/watchlist", watchlistRouter)
router.use("/wallet", walletRouter)
router.use("/portfolio", portfolioRouter)
export default router;