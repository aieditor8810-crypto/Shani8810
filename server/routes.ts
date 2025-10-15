import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import { insertUserSchema, insertTransactionSchema, loginSchema, insertAdminSchema } from "@shared/schema";
import { z } from "zod";

// Extend Express session to include user and admin
declare module "express-session" {
  interface SessionData {
    userId?: string;
    adminId?: string;
  }
}

// Middleware to check if user is authenticated
function requireAuth(req: Request, res: Response, next: () => void) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

// Middleware to check if admin is authenticated
function requireAdmin(req: Request, res: Response, next: () => void) {
  if (!req.session.adminId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // ============= User Auth Routes =============
  
  // Register new user
  app.post("/api/register", async (req: Request, res: Response) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      // Check if username already exists
      const existingUser = await storage.getUserByUsername(data.username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(data.password, 10);
      
      // Create user
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });

      // Set session
      req.session.userId = user.id;
      
      res.json({ id: user.id, username: user.username });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to register user" });
    }
  });

  // User login
  app.post("/api/login", async (req: Request, res: Response) => {
    try {
      const data = loginSchema.parse(req.body);
      
      // Find user
      const user = await storage.getUserByUsername(data.username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Verify password
      const isValid = await bcrypt.compare(data.password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Set session
      req.session.userId = user.id;
      
      res.json({ id: user.id, username: user.username });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to login" });
    }
  });

  // User logout
  app.post("/api/logout", (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  // Get current user
  app.get("/api/user", requireAuth, async (req: Request, res: Response) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      res.json({ id: user.id, username: user.username, phoneNumber: user.phoneNumber });
    } catch (error) {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  // ============= Wallet Routes =============
  
  // Get user wallet
  app.get("/api/wallet", requireAuth, async (req: Request, res: Response) => {
    try {
      const wallet = await storage.getWallet(req.session.userId!);
      if (!wallet) {
        return res.status(404).json({ error: "Wallet not found" });
      }
      
      res.json(wallet);
    } catch (error) {
      res.status(500).json({ error: "Failed to get wallet" });
    }
  });

  // ============= Transaction Routes =============
  
  // Create deposit request
  app.post("/api/transactions", requireAuth, async (req: Request, res: Response) => {
    try {
      const data = insertTransactionSchema.omit({ userId: true }).parse(req.body);
      
      const transaction = await storage.createTransaction({
        ...data,
        userId: req.session.userId!,
      });
      
      res.json(transaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create transaction" });
    }
  });

  // Get user transactions
  app.get("/api/transactions", requireAuth, async (req: Request, res: Response) => {
    try {
      const transactions = await storage.getTransactions(req.session.userId!);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get transactions" });
    }
  });

  // ============= Admin Routes =============
  
  // Admin login
  app.post("/api/admin/login", async (req: Request, res: Response) => {
    try {
      const data = loginSchema.parse(req.body);
      
      // Find admin
      const admin = await storage.getAdminByUsername(data.username);
      if (!admin) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Verify password
      const isValid = await bcrypt.compare(data.password, admin.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Set admin session
      req.session.adminId = admin.id;
      
      res.json({ id: admin.id, username: admin.username });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to login" });
    }
  });

  // Admin logout
  app.post("/api/admin/logout", (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  // Get all transactions (admin only)
  app.get("/api/admin/transactions", requireAdmin, async (req: Request, res: Response) => {
    try {
      const transactions = await storage.getAllTransactions();
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get transactions" });
    }
  });

  // Approve transaction (admin only)
  app.post("/api/admin/transactions/:id/approve", requireAdmin, async (req: Request, res: Response) => {
    try {
      const transaction = await storage.updateTransactionStatus(req.params.id, "approved");
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ error: "Failed to approve transaction" });
    }
  });

  // Reject transaction (admin only)
  app.post("/api/admin/transactions/:id/reject", requireAdmin, async (req: Request, res: Response) => {
    try {
      const transaction = await storage.updateTransactionStatus(req.params.id, "rejected");
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ error: "Failed to reject transaction" });
    }
  });

  // Create admin (for initial setup - should be removed in production)
  app.post("/api/admin/create", async (req: Request, res: Response) => {
    try {
      const data = insertAdminSchema.parse(req.body);
      
      // Check if admin already exists
      const existingAdmin = await storage.getAdminByUsername(data.username);
      if (existingAdmin) {
        return res.status(400).json({ error: "Admin already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(data.password, 10);
      
      // Create admin
      const admin = await storage.createAdmin({
        ...data,
        password: hashedPassword,
      });
      
      res.json({ id: admin.id, username: admin.username });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create admin" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
