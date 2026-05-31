export function formatMessage(message: string): string {
  const trimmed = message.trim()

  if (!trimmed) {
    return 'Empty message'
  }

  return `Echo: ${trimmed}`
}
