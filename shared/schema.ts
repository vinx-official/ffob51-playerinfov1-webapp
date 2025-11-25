import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const playerSchema = z.object({
  uid: z.string(),
  name: z.string().optional(),
  level: z.number().or(z.string()).optional(),
  country: z.string().optional(),
  region: z.string().optional(),
  accountCreated: z.string().optional(),
  lastLogin: z.string().optional(),
  kills: z.number().or(z.string()).optional(),
  matches: z.number().or(z.string()).optional(),
  wins: z.number().or(z.string()).optional(),
  avatarUrl: z.string().optional(),
  rank: z.string().optional(),
  tier: z.string().optional(),
  experience: z.number().or(z.string()).optional(),
  guild: z.string().optional(),
  signature: z.string().optional(),
});

export const apiResponseSchema = z.object({
  status: z.string().optional(),
  data: z.any().optional(),
  Error: z.array(z.object({
    message: z.string(),
  })).optional(),
});

export type Player = z.infer<typeof playerSchema>;
export type ApiResponse = z.infer<typeof apiResponseSchema>;
