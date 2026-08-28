// Sleeps for `ms` (default 2000) — for concurrency and timeout checks.
export default async (request: Request) => {
  const ms = Number(new URL(request.url).searchParams.get("ms") ?? "2000");
  await new Promise((r) => setTimeout(r, ms));
  return new Response(`slept ${ms}ms\n`);
};
