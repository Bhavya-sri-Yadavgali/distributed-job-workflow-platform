import { FastifyInstance } from "fastify";
import { createJobSchema } from "./job.schema.js";
import {
  createJob,
  getJobs,
  getJobById,
  deleteJob,
  updateJobStatus,
  getJobExecutions,
} from "./job.service.js";

export async function jobRoutes(app: FastifyInstance) {
  // Create a job
  app.post(
    "/jobs",
    {
      schema: createJobSchema,
    },
    async (request, reply) => {
      const job = await createJob(request.body as any);

      return reply.code(201).send(job);
    }
  );

  // Get all jobs
  app.get("/jobs", async () => {
    return getJobs();
  });

  // Get one job
  app.get("/jobs/:id", async (request, reply) => {
    const { id } = request.params as { id: string };

    const job = await getJobById(id);

    if (!job) {
      return reply.code(404).send({
        error: "Job not found",
      });
    }

    return job;
  });

  // Delete a job
  app.delete("/jobs/:id", async (request, reply) => {
    const { id } = request.params as { id: string };

    const job = await deleteJob(id);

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

  app.patch(
  "/jobs/:id/status",
  {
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
  },
  async (request, reply) => {
    const { id } = request.params as { id: string };

    const { status } = request.body as {
      status:
        | "pending"
        | "queued"
        | "running"
        | "completed"
        | "failed";
    };

    try {
      const job = await updateJobStatus(id, status);

      if (!job) {
        return reply.code(404).send({
          error: "Job not found",
        });
      }

      return job;
    } catch (error) {
      return reply.code(400).send({
        error:
          error instanceof Error
            ? error.message
            : "Invalid status transition",
      });
    }
  }
);

  app.get("/jobs/:id/executions", async (request, reply) => {
  const { id } = request.params as { id: string };

  const job = await getJobById(id);

  if (!job) {
    return reply.code(404).send({
      error: "Job not found",
    });
  }

  return getJobExecutions(id);
});
}