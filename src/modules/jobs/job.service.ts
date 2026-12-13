import { pool } from "../../db/client.js";

type JobStatus =
  | "pending"
  | "queued"
  | "running"
  | "completed"
  | "failed";

interface CreateJobInput {
  name: string;
  type: string;
  payload: Record<string, unknown>;
  priority?: number;
}

const allowedTransitions: Record<JobStatus, JobStatus[]> = {
  pending: ["queued"],
  queued: ["running"],
  running: ["completed", "failed"],
  completed: [],
  failed: ["queued"],
};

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

export async function updateJobStatus(
  id: string,
  newStatus: JobStatus
) {
  const currentJob = await getJobById(id);

  if (!currentJob) {
    return null;
  }

  const currentStatus = currentJob.status as JobStatus;
  const allowed = allowedTransitions[currentStatus];

  if (!allowed.includes(newStatus)) {
    throw new Error(
      `Invalid state transition: ${currentStatus} -> ${newStatus}`
    );
  }

  const result = await pool.query(
    `
    UPDATE jobs
    SET status = $1,
        updated_at = NOW()
    WHERE id = $2
    RETURNING *
    `,
    [newStatus, id]
  );

  return result.rows[0];
}

export async function createExecution(
  jobId: string,
  attemptNumber: number,
  workerId: string
) {
  const result = await pool.query(
    `
    INSERT INTO job_executions (
      job_id,
      attempt_number,
      worker_id,
      status,
      started_at
    )
    VALUES ($1, $2, $3, $4, NOW())
    RETURNING *
    `,
    [
      jobId,
      attemptNumber,
      workerId,
      "running",
    ]
  );

  return result.rows[0];
}

export async function completeExecution(
  executionId: string,
  status: "completed" | "failed",
  error?: string
) {
  const result = await pool.query(
    `
    UPDATE job_executions
    SET status = $1,
        finished_at = NOW(),
        error = $2
    WHERE id = $3
    RETURNING *
    `,
    [
      status,
      error ?? null,
      executionId,
    ]
  );

  return result.rows[0] ?? null;
}

export async function getJobExecutions(jobId: string) {
  const result = await pool.query(
    `
    SELECT *
    FROM job_executions
    WHERE job_id = $1
    ORDER BY attempt_number ASC
    `,
    [jobId]
  );

  return result.rows;
}