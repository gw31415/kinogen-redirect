import { Hono } from "hono"

const NEW_DOMAIN = "https://kinogen.org";

const app = new Hono<{ Bindings: CloudflareBindings }>()
  .get("*", (c) => c.redirect(new URL(c.req.path, NEW_DOMAIN), 301));

export default app;
