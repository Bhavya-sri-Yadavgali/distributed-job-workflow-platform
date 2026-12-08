import Fastify from "fastify";
import { jobRoutes } from "./modules/jobs/job.routes";

export function buildApp() {
  const app = Fastify({
    logger: true,
  });

  app.get("/health", async () => {
    return {
      status: "ok",
    };
  });
app.register(jobRoutes);
  return app;
}