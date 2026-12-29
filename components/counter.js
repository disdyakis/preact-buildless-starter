import { styled } from 'goober'
import { html } from 'htm/preact'
import { useState } from 'preact/hooks'
import { button } from '/components/native.js'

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
    <h1>counter</h1>
    <${Wrapper}>
      <${button} onClick=${() => setCount(count - 1)}>-<//>
      <div style="min-width: 3ch; text-align: center;">${count}</div>
      <${button} onClick=${() => setCount(count + 1)}>+<//>
    <//>
  `
}
