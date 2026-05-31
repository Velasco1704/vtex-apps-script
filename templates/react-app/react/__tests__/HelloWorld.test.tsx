import React from 'react'
import { render } from '@vtex/test-tools/react'

import HelloWorld from '../components/HelloWorld'
import * as useGreetingHook from '../hooks/useGreeting'

jest.mock('../hooks/useGreeting')

describe('HelloWorld Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    ;(useGreetingHook.useGreeting as jest.Mock).mockReturnValue(
      'Hello, Daniel!'
    )
  })

  it('should render without crashing', () => {
    const { container } = render(<HelloWorld name="Daniel" />)

    expect(container).toBeInTheDocument()
  })

  it('should display the greeting message', () => {
    const { getByText } = render(<HelloWorld name="Daniel" />)

    expect(getByText('Hello, Daniel!')).toBeInTheDocument()
  })

  it('should render the text inside its css handle', () => {
    const { container } = render(<HelloWorld name="Daniel" />)

    expect(container.querySelector('.helloWorldText')).toBeInTheDocument()
  })

  it('should call useGreeting with the given name', () => {
    render(<HelloWorld name="Daniel" />)

    expect(useGreetingHook.useGreeting).toHaveBeenCalledWith('Daniel')
  })
})
