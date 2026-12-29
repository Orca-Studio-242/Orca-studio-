import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const users = sqliteTable("users", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

export const models = sqliteTable("models", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  repoId: text("repo_id").notNull(),
  localPath: text("local_path"),
  sizeBytes: integer("size_bytes"),
  quant: text("quant"),
  downloadedAt: text("downloaded_at"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

export const projects = sqliteTable("projects", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

export const threads = sqliteTable("threads", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  projectId: text("project_id").references(() => projects.id, { onDelete: "set null" }),
  modelId: text("model_id").references(() => models.id, { onDelete: "set null" }),
  title: text("title").notNull().default("New chat"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
  updatedAt: text("updated_at").notNull().default(sql`(datetime('now'))`),
});

export const messages = sqliteTable("messages", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  threadId: text("thread_id").notNull().references(() => threads.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  content: text("content").notNull(),
  tokens: integer("tokens"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

export const datasets = sqliteTable("datasets", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  source: text("source").notNull(),
  path: text("path").notNull(),
  rows: integer("rows"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

export const trainingRuns = sqliteTable("training_runs", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  baseModelId: text("base_model_id").references(() => models.id, { onDelete: "set null" }),
  datasetId: text("dataset_id").references(() => datasets.id, { onDelete: "set null" }),
  method: text("method").notNull(),
  params: text("params").notNull().default("{}"),
  status: text("status").notNull().default("queued"),
  outputPath: text("output_path"),
  startedAt: text("started_at"),
  finishedAt: text("finished_at"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

export const exportsTable = sqliteTable("exports", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  runId: text("run_id").notNull().references(() => trainingRuns.id, { onDelete: "cascade" }),
  format: text("format").notNull(),
  path: text("path"),
  status: text("status").notNull().default("queued"),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});
