import db from "./database/database.js";
import { WalletService } from "./services/index.js";

const main = async () => {
    const userId = "278228e6-85e0-4215-a4b6-5f0344650f7d";
    const currency = "INR";

    const walletService = new WalletService();

    const wallet = await walletService.initiateWallet(userId, currency);

    console.log("Wallet created successfully:");
    console.log(wallet);
};

main()
    .catch((error) => {
        console.error("Failed to initiate wallet:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await db.destroy();
    });