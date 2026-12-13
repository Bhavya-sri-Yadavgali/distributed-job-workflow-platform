"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobRoutes = jobRoutes;
const fastify_1 = require("fastify");
const job_schema_1 = require("./job.schema");
const job_service_1 = require("./job.service");
async function jobRoutes(app) {
    // Create a job
    app.post("/jobs", {
        schema: job_schema_1.createJobSchema,
    }, async (request, reply) => {
        const job = await (0, job_service_1.createJob)(request.body);
        return reply.code(201).send(job);
    });
    // Get all jobs
    app.get("/jobs", async () => {
        return (0, job_service_1.getJobs)();
    });
    // Get one job
    app.get("/jobs/:id", async (request, reply) => {
        const { id } = request.params;
        const job = await (0, job_service_1.getJobById)(id);
        if (!job) {
            return reply.code(404).send({
                error: "Job not found",
            });
        }
        return job;
    });
    // Delete a job
    app.delete("/jobs/:id", async (request, reply) => {
        const { id } = request.params;
        const job = await (0, job_service_1.deleteJob)(id);
        if (!job) {
            return reply.code(404).send({
                error: "Job not found",
            });
        }
        return {
            message: "Job deleted successfully",
            job,
        };
    });
    app.patch("/jobs/:id/status", {
        schema: {
            body: {
                type: "object",
                required: ["status"],
                additionalProperties: false,
                properties: {
                    status: {
                        type: "string",
                        enum: [
                            "pending",
                            "queued",
                            "running",
                            "completed",
                            "failed",
                        ],
                    },
                },
            },
        },
    }, async (request, reply) => {
        const { id } = request.params;
        const { status } = request.body;
        try {
            const job = await (0, job_service_1.updateJobStatus)(id, status);
            if (!job) {
                return reply.code(404).send({
                    error: "Job not found",
                });
            }
            return job;
        }
        catch (error) {
            return reply.code(400).send({
                error: error instanceof Error
                    ? error.message
                    : "Invalid status transition",
            });
        }
    });
    app.get("/jobs/:id/executions", async (request, reply) => {
        const { id } = request.params;
        const job = await (0, job_service_1.getJobById)(id);
        if (!job) {
            return reply.code(404).send({
                error: "Job not found",
            });
        }
        return (0, job_service_1.getJobExecutions)(id);
    });
}
//# sourceMappingURL=job.routes.js.map