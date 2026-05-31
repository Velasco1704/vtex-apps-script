import React from 'react'
import { render } from '@vtex/test-tools/react'

import {{COMPONENT_NAME}} from '../{{COMPONENT_NAME}}'

describe('{{COMPONENT_NAME}}', () => {
  it('should render without crashing', () => {
    const { container } = render(<{{COMPONENT_NAME}} />)

    expect(container).toBeInTheDocument()
  })

  it('should render inside its container handle', () => {
    const { container } = render(<{{COMPONENT_NAME}} />)

    expect(container.querySelector('.container')).toBeInTheDocument()
  })

  it('should greet using the provided greeting prop', () => {
    const { getByText } = render(<{{COMPONENT_NAME}} greeting="Daniel" />)

    expect(getByText('Hello, Daniel!')).toBeInTheDocument()
  })

  it('should default the greeting to World', () => {
    const { getByText } = render(<{{COMPONENT_NAME}} />)

    expect(getByText('Hello, World!')).toBeInTheDocument()
  })
})
