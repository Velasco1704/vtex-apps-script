// First middleware in the `status` route chain. Validates the route params
// before the next handler runs.
export async function validate(ctx: Context, next: () => Promise<void>) {
  const {
    vtex: {
      route: {
        params: { code },
      },
    },
  } = ctx

  if (Number.isNaN(Number(code))) {
    ctx.status = 400
    ctx.body = { error: 'The "code" route param must be a number' }

    return
  }

  await next()
}
