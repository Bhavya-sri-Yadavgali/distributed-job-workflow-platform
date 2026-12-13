export declare const createJobSchema: {
    body: {
        type: string;
        required: string[];
        additionalProperties: boolean;
        properties: {
            name: {
                type: string;
                minLength: number;
            };
            type: {
                type: string;
                minLength: number;
            };
            payload: {
                type: string;
            };
            priority: {
                type: string;
                minimum: number;
                default: number;
            };
        };
    };
};
//# sourceMappingURL=job.schema.d.ts.map