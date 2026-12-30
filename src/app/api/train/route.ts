import { spawn } from "child_process";
import { randomUUID } from "crypto";
import { mkdir, readdir, readFile, writeFile } from "fs/promises";
import os from "os";
import path from "path";

export const runtime = "nodejs";

const RUNS = path.join(os.tmpdir(), "quanta-runs");
let busy = false;

// This route starts programs on the computer, so only allow local use.
function isLocal(req: Request) {
  const host = req.headers.get("host") ?? "";
  const origin = req.headers.get("origin");
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) && (!origin || new URL(origin).host === host);
}

function badData(text: string): string | null {
  const lines = text.split("\n").filter((l) => l.trim());
  if (!lines.length) return "The file is empty.";
  for (let i = 0; i < lines.length; i++) {
    try {
      const row = JSON.parse(lines[i]);
      if (typeof row.instruction !== "string" || typeof row.response !== "string") throw new Error();
    } catch {
      return `Line ${i + 1} needs "instruction" and "response" text.`;
    }
  }
  return null;
}

export async function POST(req: Request) {
  if (!isLocal(req)) return new Response("Local use only.", { status: 403 });
  const file = (await req.formData()).get("file");
  if (!(file instanceof File) || file.size > 5_000_000)
    return new Response("Choose a JSONL file under 5 MB.", { status: 400 });
  const text = await file.text();
  const problem = badData(text);
  if (problem) return new Response(problem, { status: 400 });
  if (busy) return new Response("A training run is already going.", { status: 409 });
  busy = true;

  const id = randomUUID();
  const dir = path.join(RUNS, id);
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "data.jsonl"), text);
  } catch (e) {
    busy = false;
    throw e;
  }

  const script = path.join(process.cwd(), "src", "backend", "train.py");
  const child = spawn(process.env.PYTHON ?? "python", ["-u", script, "data.jsonl", "--out", "model"], { cwd: dir });

  const stream = new ReadableStream({
    start(controller) {
      let open = true;
      const send = (s: string | Buffer) => {
        if (open) controller.enqueue(new Uint8Array(Buffer.from(s)));
      };
      const finish = (last: string) => {
        busy = false;
        send(last);
        if (open) controller.close();
        open = false;
      };
      child.stdout.on("data", send);
      child.stderr.on("data", send);
      child.on("error", (e) => finish(`\nCould not start Python: ${e.message}\nQUANTA_FAILED\n`));
      child.on("close", (code) => finish(code === 0 ? `\nQUANTA_DONE ${id}\n` : `\nQUANTA_FAILED (exit ${code})\n`));
    },
    cancel() {
      child.kill();
      busy = false;
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

export async function GET(req: Request) {
  if (!isLocal(req)) return new Response("Local use only.", { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response("Bad id.", { status: 400 });
  const dir = path.join(RUNS, id);
  const all = await readdir(dir, { recursive: true }).catch(() => [] as string[]);
  const gguf = all.find((f) => f.endsWith(".gguf"));
  if (!gguf) return new Response("No GGUF file found.", { status: 404 });
  return new Response(new Uint8Array(await readFile(path.join(dir, gguf))), {
    headers: { "Content-Disposition": `attachment; filename="${path.basename(gguf)}"` },
  });
}
