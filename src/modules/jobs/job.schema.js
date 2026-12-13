"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJobSchema = void 0;
exports.createJobSchema = {
    body: {
        type: "object",
        required: ["name", "type", "payload"],
        additionalProperties: false,
        properties: {
            name: {
                type: "string",
                minLength: 1,
            },
            type: {
                type: "string",
                minLength: 1,
            },
            payload: {
                type: "object",
            },
            priority: {
                type: "integer",
                minimum: 0,
                default: 0,
            },
        },
    },
};
//# sourceMappingURL=job.schema.js.map