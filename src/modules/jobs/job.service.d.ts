type JobStatus = "pending" | "queued" | "running" | "completed" | "failed";
interface CreateJobInput {
    name: string;
    type: string;
    payload: Record<string, unknown>;
    priority?: number;
}
export declare function createJob(input: CreateJobInput): Promise<any>;
export declare function getJobs(): Promise<any>;
export declare function getJobById(id: string): Promise<any>;
export declare function deleteJob(id: string): Promise<any>;
export declare function updateJobStatus(id: string, newStatus: JobStatus): Promise<any>;
export declare function createExecution(jobId: string, attemptNumber: number, workerId: string): Promise<any>;
export declare function completeExecution(executionId: string, status: "completed" | "failed", error?: string): Promise<any>;
export declare function getJobExecutions(jobId: string): Promise<any>;
export {};
//# sourceMappingURL=job.service.d.ts.map