// Suppress specific React warnings in tests
const originalError = console.error

console.error = (...args) => {
  // Suppress "Warning: An update to ... inside a test was not wrapped in act(...)"
  if (
    typeof args[0] === 'string' &&
    args[0].includes('inside a test was not wrapped in act')
  ) {
    return
  }

  // Suppress "Warning: Can't perform a React state update on an unmounted component"
  if (
    typeof args[0] === 'string' &&
    args[0].includes(
      "Warning: Can't perform a React state update on an unmounted component"
    )
  ) {
    return
  }

  originalError.call(console, ...args)
}
