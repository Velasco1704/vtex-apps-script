import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { useGreeting } from '../hooks'

const CSS_HANDLES = ['helloWorld', 'helloWorldText'] as const

interface Props {
  name: string
}

function HelloWorld({ name }: Props) {
  const handles = useCssHandles(CSS_HANDLES)
  const message = useGreeting(name)

  return (
    <div className={handles.helloWorld}>
      <span className={handles.helloWorldText}>{message}</span>
    </div>
  )
}

export default HelloWorld
