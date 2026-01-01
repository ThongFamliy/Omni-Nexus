import { db } from "./db";
import { wallets, miniApps, vms, type InsertWallet, type InsertMiniApp, type InsertVm } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Wallet
  getWallet(userId: string): Promise<typeof wallets.$inferSelect | undefined>;
  createWallet(userId: string): Promise<typeof wallets.$inferSelect>;
  
  // Mini Apps
  getMiniApps(): Promise<(typeof miniApps.$inferSelect)[]>;
  seedMiniApps(): Promise<void>;

  // VMs
  getVms(userId: string): Promise<(typeof vms.$inferSelect)[]>;
  createVm(userId: string, data: InsertVm): Promise<typeof vms.$inferSelect>;
  updateVmStatus(id: number, status: string): Promise<typeof vms.$inferSelect | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Wallet
  async getWallet(userId: string) {
    const [wallet] = await db.select().from(wallets).where(eq(wallets.userId, userId));
    return wallet;
  }

  async createWallet(userId: string) {
    const address = "0x" + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join("");
    const mnemonic = "word ".repeat(12).trim(); // Mock mnemonic
    const privateKey = "0x" + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join("");
    const [wallet] = await db.insert(wallets).values({
      userId,
      address,
      balance: (Math.random() * 10).toFixed(4), // Mock balance
      currency: "ETH",
      mnemonic,
      privateKey,
      assets: [
        { symbol: "ETH", amount: "2.5" },
        { symbol: "USDT", amount: "1500" },
        { symbol: "BTC", amount: "0.05" }
      ]
    }).returning();
    return wallet;
  }

  // Mini Apps
  async getMiniApps() {
    try {
      return await db.select().from(miniApps);
    } catch (error) {
      console.error("Database error in getMiniApps:", error);
      return [];
    }
  }

  async seedMiniApps() {
    try {
      const count = await db.select().from(miniApps);
      if (count.length === 0) {
        await db.insert(miniApps).values([
          { name: "Flappy Droid", description: "Classic flying game", category: "Game", appUrl: "/miniapps/game", iconUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=flappy" },
          { name: "DeFi Swap", description: "Swap tokens instantly", category: "Finance", appUrl: "/miniapps/swap", iconUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=swap" },
          { name: "Cloud Terminal", description: "Access your VM", category: "Utility", appUrl: "/miniapps/terminal", iconUrl: "https://api.dicebear.com/9.x/pixel-art/svg?seed=term" },
        ]);
      }
    } catch (error) {
      console.error("Error seeding mini apps:", error);
    }
  }

  // VMs
  async getVms(userId: string) {
    return db.select().from(vms).where(eq(vms.userId, userId));
  }

  async createVm(userId: string, data: InsertVm) {
    const [vm] = await db.insert(vms).values({
      ...data,
      userId,
      status: "provisioning",
      ipAddress: "10.0.0." + Math.floor(Math.random() * 255)
    }).returning();
    return vm;
  }

  async updateVmStatus(id: number, status: string) {
    const [vm] = await db.update(vms).set({ status }).where(eq(vms.id, id)).returning();
    return vm;
  }
}

export const storage = new DatabaseStorage();
