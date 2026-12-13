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



export async function getJobs() {
  const result = await pool.query(
    `
    SELECT *
    FROM jobs
    ORDER BY priority DESC, created_at DESC
    `
  );

  return result.rows;
}

export async function getJobById(id: string) {
  const result = await pool.query(
    `
    SELECT *
    FROM jobs
    WHERE id = $1
    `,
    [id]
  );

  return result.rows[0] ?? null;
}

export async function deleteJob(id: string) {
  const result = await pool.query(
    `
    DELETE FROM jobs
    WHERE id = $1
    RETURNING *
    `,
    [id]
  );

  return result.rows[0] ?? null;
}