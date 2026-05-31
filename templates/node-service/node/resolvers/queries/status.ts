// GraphQL query resolver. Resolves the `status` field declared in
// graphql/schema.graphql by calling a REST client.
export const status = async (
  _: unknown,
  { code }: { code: number },
  ctx: Context
) => {
  const {
    clients: { status: statusClient },
    vtex: { logger },
  } = ctx

  try {
    const description = await statusClient.getStatus(code)

    return { code, description }
  } catch (error) {
    logger.error({ message: 'Failed to fetch status', error })

    throw new Error('Failed to fetch status')
  }
}
