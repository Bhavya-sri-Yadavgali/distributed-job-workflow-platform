import { pool } from "../../db/client";

interface CreateJobInput {
  name: string;
  type: string;
  payload: Record<string, unknown>;
  priority?: number;
}

export async function createJob(input: CreateJobInput) {
  const result = await pool.query(
    `
    INSERT INTO jobs (name, type, payload, priority)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [
      input.name,
      input.type,
      input.payload,
      input.priority ?? 0,
    ]
  );

  return result.rows[0];
}