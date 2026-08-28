// Cron target: accepts only the platform's bearer token.
export default async (request: Request) => {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("unauthorized\n", { status: 401 });
  }
  return Response.json({ ok: true, at: new Date().toISOString() });
};
