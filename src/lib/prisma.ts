import { PrismaClient } from "@prisma/client";

const dbUrl = process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL || "file:./dev.db";

let prismaClientOptions: any = {
  log: ["query"],
};

// Only use SQLite adapter when the database URL points to a file database and not running on Vercel
const isVercel = process.env.VERCEL === "1";
if (dbUrl.startsWith("file:") && !isVercel) {
  try {
    const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
    prismaClientOptions.adapter = new PrismaBetterSqlite3({ url: dbUrl.replace("file:", "") });
  } catch (error) {
    console.error("Failed to load SQLite adapter:", error);
  }
}

// Force delete cached global instance to pick up new schema models
delete (global as any).prisma;

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma || new PrismaClient(prismaClientOptions);

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
