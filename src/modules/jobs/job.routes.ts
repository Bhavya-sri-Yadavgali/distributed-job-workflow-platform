import { FastifyInstance } from "fastify";
import { createJobSchema } from "./job.schema";
import { createJob } from "./job.service";

export async function jobRoutes(app: FastifyInstance) {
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
}