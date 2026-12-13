import Fastify from "fastify";
import { jobRoutes } from "./modules/jobs/job.routes.js";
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


// Invoke-RestMethod `
//   -Method Post `
//   -Uri http://localhost:3000/jobs `
//   -ContentType "application/json" `
//   -Body '{"name":"send-email","type":"email","payload":{"to":"test@example.com"},"priority":5}'