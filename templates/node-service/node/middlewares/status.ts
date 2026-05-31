// REST route handler for `GET /_v/app/status/:code` (see node/service.json).
// Middlewares receive the koa-like context and call `next()` to continue.
export async function status(ctx: Context, next: () => Promise<void>) {
  const {
    clients: { status: statusClient },
    vtex: {
      route: {
        params: { code },
      },
    },
  } = ctx

  const description = await statusClient.getStatus(Number(code))

  ctx.status = 200
  ctx.body = { code: Number(code), description }

  await next()
}
