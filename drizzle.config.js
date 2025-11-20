// drizzle.config.js
import "dotenv/config"; // loads .env.local automatically
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./utils/schema.js",    // path to your Drizzle schema file
  out: "./drizzle",             // output folder for migrations
  dialect: "postgresql",        // or "mysql", "sqlite", etc.
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_yxXN8ICYVZT3@ep-holy-dream-ahpol2xz-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',  // read from .env.local
  },
});
