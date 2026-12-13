import { Pool } from "pg";
import { env } from "../config/env.js";

console.log("DB URL:", env.DATABASE_URL);

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
});