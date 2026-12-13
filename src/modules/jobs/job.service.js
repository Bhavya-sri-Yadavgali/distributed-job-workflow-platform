"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJob = createJob;
exports.getJobs = getJobs;
exports.getJobById = getJobById;
exports.deleteJob = deleteJob;
exports.updateJobStatus = updateJobStatus;
exports.createExecution = createExecution;
exports.completeExecution = completeExecution;
exports.getJobExecutions = getJobExecutions;
const client_1 = require("../../db/client");
const allowedTransitions = {
    pending: ["queued"],
    queued: ["running"],
    running: ["completed", "failed"],
    completed: [],
    failed: ["queued"],
};
async function createJob(input) {
    const result = await client_1.pool.query(`
    INSERT INTO jobs (name, type, payload, priority)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `, [
        input.name,
        input.type,
        input.payload,
        input.priority ?? 0,
    ]);
    return result.rows[0];
}
async function getJobs() {
    const result = await client_1.pool.query(`
    SELECT *
    FROM jobs
    ORDER BY priority DESC, created_at DESC
    `);
    return result.rows;
}
async function getJobById(id) {
    const result = await client_1.pool.query(`
    SELECT *
    FROM jobs
    WHERE id = $1
    `, [id]);
    return result.rows[0] ?? null;
}
async function deleteJob(id) {
    const result = await client_1.pool.query(`
    DELETE FROM jobs
    WHERE id = $1
    RETURNING *
    `, [id]);
    return result.rows[0] ?? null;
}
async function updateJobStatus(id, newStatus) {
    const currentJob = await getJobById(id);
    if (!currentJob) {
        return null;
    }
    const currentStatus = currentJob.status;
    const allowed = allowedTransitions[currentStatus];
    if (!allowed.includes(newStatus)) {
        throw new Error(`Invalid state transition: ${currentStatus} -> ${newStatus}`);
    }
    const result = await client_1.pool.query(`
    UPDATE jobs
    SET status = $1,
        updated_at = NOW()
    WHERE id = $2
    RETURNING *
    `, [newStatus, id]);
    return result.rows[0];
}
async function createExecution(jobId, attemptNumber, workerId) {
    const result = await client_1.pool.query(`
    INSERT INTO job_executions (
      job_id,
      attempt_number,
      worker_id,
      status,
      started_at
    )
    VALUES ($1, $2, $3, $4, NOW())
    RETURNING *
    `, [
        jobId,
        attemptNumber,
        workerId,
        "running",
    ]);
    return result.rows[0];
}
async function completeExecution(executionId, status, error) {
    const result = await client_1.pool.query(`
    UPDATE job_executions
    SET status = $1,
        finished_at = NOW(),
        error = $2
    WHERE id = $3
    RETURNING *
    `, [
        status,
        error ?? null,
        executionId,
    ]);
    return result.rows[0] ?? null;
}
async function getJobExecutions(jobId) {
    const result = await client_1.pool.query(`
    SELECT *
    FROM job_executions
    WHERE job_id = $1
    ORDER BY attempt_number ASC
    `, [jobId]);
    return result.rows;
}
//# sourceMappingURL=job.service.js.map