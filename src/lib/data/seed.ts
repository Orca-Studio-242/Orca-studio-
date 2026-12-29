export const seedModels = [
  { id: "m1", repoId: "unsloth/Qwen3-8B-GGUF", localPath: null, quant: "Q4_K_M", sizeBytes: 5000000000, downloadedAt: null },
  { id: "m2", repoId: "unsloth/Llama-3.2-3B-GGUF", localPath: "/models/llama3.2", quant: "Q8_0", sizeBytes: 3200000000, downloadedAt: "2026-12-01T00:00:00Z" },
];
export const seedThreads = [
  { id: "t1", title: "Hello world", modelId: "m2", projectId: null, updatedAt: "2026-12-28T10:00:00Z" },
];
export const seedMessages = [
  { id: "msg1", threadId: "t1", role: "user" as const, content: "Hi", createdAt: "2026-12-28T10:00:00Z" },
  { id: "msg2", threadId: "t1", role: "assistant" as const, content: "Hello! How can I help?", createdAt: "2026-12-28T10:00:01Z" },
];
export const seedProjects = [{ id: "p1", name: "Demo project", description: null }];
export const seedDatasets = [{ id: "d1", name: "sample.jsonl", source: "file" as const, path: "/data/sample.jsonl", rows: 100 }];
export const seedRuns: any[] = [];
