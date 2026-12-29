export type User = { id: string; email: string };
export type Model = { id: string; repoId: string; localPath: string | null; quant: string | null; sizeBytes: number | null; downloadedAt: string | null };
export type Thread = { id: string; title: string; modelId: string | null; projectId: string | null; updatedAt: string };
export type Message = { id: string; threadId: string; role: "user" | "assistant" | "system" | "tool"; content: string; createdAt: string };
export type Project = { id: string; name: string; description: string | null };
export type Dataset = { id: string; name: string; source: "file" | "hub"; path: string; rows: number | null };
export type TrainingRun = { id: string; baseModelId: string | null; datasetId: string | null; method: "lora" | "qlora" | "full"; status: "queued" | "running" | "done" | "failed" | "cancelled"; params: Record<string, unknown>; createdAt: string };
