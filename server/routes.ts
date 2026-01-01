import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { registerChatRoutes } from "./replit_integrations/chat";
import { registerImageRoutes } from "./replit_integrations/image";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register Integrations
  await setupAuth(app);
  registerAuthRoutes(app);
  registerChatRoutes(app);
  registerImageRoutes(app);

  // Initialize Data
  await storage.seedMiniApps();

  // Middleware to check auth for specific routes (optional, but good practice)
  const requireAuth = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) return next();
    res.status(401).json({ message: "Unauthorized" });
  };

  // Wallet Routes
  app.get(api.wallet.get.path, requireAuth, async (req: any, res) => {
    const userId = req.user.claims.sub;
    let wallet = await storage.getWallet(userId);
    if (!wallet) {
      wallet = await storage.createWallet(userId);
    }
    res.json(wallet);
  });

  app.post(api.wallet.create.path, requireAuth, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const wallet = await storage.createWallet(userId);
    res.status(201).json(wallet);
  });

  // Mini Apps Routes
  app.get(api.miniApps.list.path, async (req, res) => {
    try {
      const apps = await storage.getMiniApps();
      res.json(apps);
    } catch (error) {
      console.error("Error fetching mini apps:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // VM Routes
  app.get(api.vms.list.path, requireAuth, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const vms = await storage.getVms(userId);
      res.json(vms);
    } catch (error) {
      console.error("Error fetching VMs:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.vms.create.path, requireAuth, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.vms.create.input.parse(req.body);
      const vm = await storage.createVm(userId, input as any);
      res.status(201).json(vm);
    } catch (e) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.post(api.vms.action.path, requireAuth, async (req, res) => {
    const { action } = req.body;
    const id = parseInt(req.params.id);
    let status = "stopped";
    if (action === "start") status = "running";
    if (action === "restart") status = "running";
    
    const vm = await storage.updateVmStatus(id, status);
    res.json(vm);
  });

  return httpServer;
}
