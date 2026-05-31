import { formatMessage } from '../../utils/format'

// GraphQL mutation resolver. Resolves the `echo` field declared in
// graphql/schema.graphql using a pure util (easy to unit test).
export const echo = async (_: unknown, { message }: { message: string }) => {
  return { message: formatMessage(message) }
}
