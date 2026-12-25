import { styled } from 'goober'
import { html } from 'htm/preact'
import { Fragment } from 'preact'
import { useState } from 'preact/hooks'
import { Button } from '/components/button.js'

const Wrapper = styled('div')`
  justify-content: center;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 1rem;
  margin-top: 1rem;
`

export function Counter() {
  const [count, setCount] = useState(0)

  return html`
    <${Fragment}>
      <h1>counter</h1>
      <${Wrapper}>
        <${Button} action=${() => setCount(count - 1)}>-<//>
        <div style="min-width: 3ch; text-align: center;">${count}</div>
        <${Button} action=${() => setCount(count + 1)}>+<//>
      <//>
    <//>
  `
}
