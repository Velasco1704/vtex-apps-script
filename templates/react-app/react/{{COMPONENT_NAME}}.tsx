import React from 'react'
import { useCssHandles } from 'vtex.css-handles'

import { HelloWorld } from './components'
import './styles.css'

const CSS_HANDLES = ['container'] as const

interface Props {
  greeting?: string
}

function {{COMPONENT_NAME}}({ greeting = 'World' }: Props) {
  const handles = useCssHandles(CSS_HANDLES)

  return (
    <div className={handles.container}>
      <HelloWorld name={greeting} />
    </div>
  )
}

{{COMPONENT_NAME}}.schema = {
  title: '{{APP_TITLE}}',
  type: 'object',
  properties: {
    greeting: {
      title: 'Greeting',
      type: 'string',
      default: 'World',
    },
  },
}

export default {{COMPONENT_NAME}}
