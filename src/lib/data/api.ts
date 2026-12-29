import { seedModels, seedThreads, seedMessages, seedProjects, seedDatasets, seedRuns } from "./seed";
import type { Model, Thread, Message, Project, Dataset, TrainingRun } from "./types";

let models: Model[] = [...seedModels];
let threads: Thread[] = [...seedThreads];
let messages: Message[] = [...seedMessages];
let projects: Project[] = [...seedProjects];
let datasets: Dataset[] = [...seedDatasets];
let runs: TrainingRun[] = [...seedRuns];

export const data = {
  models: { list: () => models, get: (id: string) => models.find(m => m.id === id) },
  threads: { list: (projectId?: string | null) => projectId ? threads.filter(t => t.projectId === projectId) : threads, get: (id: string) => threads.find(t => t.id === id), create: (m: Omit<Thread, "id" | "updatedAt">) => { const t = { ...m, id: "t" + (threads.length + 1), updatedAt: new Date().toISOString() }; threads.push(t); return t; } },
  messages: { list: (threadId: string) => messages.filter(m => m.threadId === threadId), add: (m: Omit<Message, "id" | "createdAt">) => { const msg = { ...m, id: "msg" + (messages.length + 1), createdAt: new Date().toISOString() }; messages.push(msg); return msg; } },
  projects: { list: () => projects, create: (name: string, description?: string | null) => { const p = { id: "p" + (projects.length + 1), name, description: description ?? null }; projects.push(p); return p; } },
  datasets: { list: () => datasets },
  runs: { list: () => runs },
};
