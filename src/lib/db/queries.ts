import { db } from "@/db"
import { users, models, threads, messages, projects, datasets, trainingRuns, exportsTable } from "@/db/schema"
import { eq, desc } from "drizzle-orm"
import { nanoid } from "nanoid"

// Users
export const createUser = async (email: string, passwordHash: string) => {
  const id = nanoid()
  await db.insert(users).values({ id, email, passwordHash })
  return { id, email }
}

export const getUserByEmail = async (email: string) => {
  const result = await db.select().from(users).where(eq(users.email, email))
  return result[0] || null
}

export const getUserById = async (id: string) => {
  const result = await db.select().from(users).where(eq(users.id, id))
  return result[0] || null
}

// Models
export const listModels = async (userId: string) => {
  return db.select().from(models).where(eq(models.userId, userId))
}

export const createModel = async (userId: string, repoId: string, quant?: string, sizeBytes?: number) => {
  const id = nanoid()
  await db.insert(models).values({ id, userId, repoId, quant: quant || null, sizeBytes: sizeBytes || null })
  return { id, userId, repoId, quant, sizeBytes }
}

// Threads
export const listThreads = async (userId: string, projectId?: string | null) => {
  if (projectId) {
    return db.select().from(threads).where(eq(threads.projectId, projectId)).orderBy(desc(threads.updatedAt))
  }
  return db.select().from(threads).where(eq(threads.userId, userId)).orderBy(desc(threads.updatedAt))
}

export const createThread = async (userId: string, modelId?: string | null, projectId?: string | null, title?: string) => {
  const id = nanoid()
  await db.insert(threads).values({ id, userId, modelId: modelId || null, projectId: projectId || null, title: title || "New chat" })
  return { id, userId, modelId, projectId, title }
}

export const getThread = async (id: string) => {
  const result = await db.select().from(threads).where(eq(threads.id, id))
  return result[0] || null
}

// Messages
export const listMessages = async (threadId: string) => {
  return db.select().from(messages).where(eq(messages.threadId, threadId)).orderBy(messages.createdAt)
}

export const createMessage = async (threadId: string, role: string, content: string, tokens?: number) => {
  const id = nanoid()
  await db.insert(messages).values({ id, threadId, role, content, tokens: tokens || null })
  return { id, threadId, role, content, tokens }
}

// Projects
export const listProjects = async (userId: string) => {
  return db.select().from(projects).where(eq(projects.userId, userId))
}

export const createProject = async (userId: string, name: string, description?: string | null) => {
  const id = nanoid()
  await db.insert(projects).values({ id, userId, name, description: description || null })
  return { id, userId, name, description }
}

// Datasets
export const listDatasets = async (userId: string) => {
  return db.select().from(datasets).where(eq(datasets.userId, userId))
}

export const createDataset = async (userId: string, name: string, source: string, path: string, rows?: number) => {
  const id = nanoid()
  await db.insert(datasets).values({ id, userId, name, source, path, rows: rows || null })
  return { id, userId, name, source, path, rows }
}

// Training runs
export const listTrainingRuns = async (userId: string) => {
  return db.select().from(trainingRuns).where(eq(trainingRuns.userId, userId))
}

export const createTrainingRun = async (userId: string, baseModelId?: string | null, datasetId?: string | null, method?: string, params?: Record<string, unknown>) => {
  const id = nanoid()
  await db.insert(trainingRuns).values({ id, userId, baseModelId: baseModelId || null, datasetId: datasetId || null, method: method || "qlora", params: JSON.stringify(params || {}) })
  return { id, userId, baseModelId, datasetId, method, params, status: "queued" }
}

// Exports
export const listExports = async (runId: string) => {
  return db.select().from(exportsTable).where(eq(exportsTable.runId, runId))
}

export const createExport = async (runId: string, format: string) => {
  const id = nanoid()
  await db.insert(exportsTable).values({ id, runId, format })
  return { id, runId, format, status: "queued" }
}
