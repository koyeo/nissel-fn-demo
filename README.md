# nissel-fn-demo

Demo for Nissel's `functions` preset. Each file under `functions/` is one route:

- `/hello?name=x` — bundles a dependency (`nanoid`) and a local helper
- `/users/:id` — parameter segment
- `/slow?ms=2000` — for concurrency / timeout tests
- `/cron` — requires `Authorization: Bearer $CRON_SECRET`
