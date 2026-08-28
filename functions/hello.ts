import { nanoid } from "nanoid";
import { greet } from "./_lib/greet";

export default async (request: Request) => {
  const name = new URL(request.url).searchParams.get("name") ?? "world";
  return Response.json({
    message: greet(name),
    id: nanoid(8),
    node: process.env.NISSEL_NODE ?? null,
    region: process.env.NISSEL_REGION ?? null,
  });
};
