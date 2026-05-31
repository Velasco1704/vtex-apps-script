export const useCssHandles = (handles: readonly string[] | string[]) => {
  const result: Record<string, string> = {}

  handles.forEach((handle) => {
    result[handle] = handle
  })

  return result
}
