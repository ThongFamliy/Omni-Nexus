import { pgTable, text, serial, integer, boolean, timestamp, jsonb, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Import Auth and Chat models
export * from "./models/auth";
export * from "./models/chat";

// === WALLET (Crypto) ===
export const wallets = pgTable("wallets", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(), // Links to auth.users.id
  address: text("address").notNull(),
  balance: numeric("balance").default("0"),
  currency: text("currency").default("ETH"),
  mnemonic: text("mnemonic"), // Encrypted or mock mnemonic
  privateKey: text("private_key"), // Encrypted or mock PK
  assets: jsonb("assets").default([]), // [{ symbol: "USDT", amount: "100" }]
});

export const insertWalletSchema = createInsertSchema(wallets).omit({ id: true });
export type Wallet = typeof wallets.$inferSelect;
export type InsertWallet = z.infer<typeof insertWalletSchema>;

// === MINI APPS ===
export const miniApps = pgTable("mini_apps", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  iconUrl: text("icon_url"),
  appUrl: text("app_url").notNull(), // URL to iframe or route
  category: text("category").default("utility"),
});

export const insertMiniAppSchema = createInsertSchema(miniApps).omit({ id: true });
export type MiniApp = typeof miniApps.$inferSelect;
export type InsertMiniApp = z.infer<typeof insertMiniAppSchema>;

// === CLOUD VM ===
export const vms = pgTable("vms", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull(),
  status: text("status").default("stopped"), // stopped, running, provisioning
  ipAddress: text("ip_address"),
  specs: jsonb("specs"), // { cpu: "2vCPU", ram: "4GB" }
});

export const insertVmSchema = createInsertSchema(vms).omit({ id: true });
export type Vm = typeof vms.$inferSelect;
export type InsertVm = z.infer<typeof insertVmSchema>;

// === API Types ===
export type WalletResponse = Wallet;
export type MiniAppResponse = MiniApp;
export type VmResponse = Vm;
