"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildApp = buildApp;
const fastify_1 = __importDefault(require("fastify"));
const job_routes_1 = require("./modules/jobs/job.routes");
function buildApp() {
    const app = (0, fastify_1.default)({
        logger: true,
    });
    app.get("/health", async () => {
        return {
            status: "ok",
        };
    });
    app.register(job_routes_1.jobRoutes);
    return app;
}
// Invoke-RestMethod `
//   -Method Post `
//   -Uri http://localhost:3000/jobs `
//   -ContentType "application/json" `
//   -Body '{"name":"send-email","type":"email","payload":{"to":"test@example.com"},"priority":5}'
//# sourceMappingURL=app.js.map