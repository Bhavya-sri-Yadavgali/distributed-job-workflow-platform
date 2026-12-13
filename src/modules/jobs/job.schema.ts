export const createJobSchema = {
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