const OLLAMA = "http://127.0.0.1:11434";
const down = () => new Response("Ollama is not running. Install it from ollama.com and start it.", { status: 502 });

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const r = await fetch(`${OLLAMA}/api/tags`);
    const { models } = await r.json();
    return Response.json(models.map((m: { name: string }) => m.name));
  } catch {
    return down();
  }
}

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json"))
    return new Response("JSON only.", { status: 415 });
  const { model, messages } = await req.json();
  try {
    const r = await fetch(`${OLLAMA}/api/chat`, {
      method: "POST",
      body: JSON.stringify({ model, messages, stream: true }),
    });
    return new Response(r.body, { status: r.status });
  } catch {
    return down();
  }
}
