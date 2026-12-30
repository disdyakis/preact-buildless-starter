import { styled } from 'goober'
import { html } from 'htm/preact'
import { StyleTransition } from 'preact-transitioning'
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

const Box = styled('div')`
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;
  height: 100px;
  opacity: 1;
  transition: opacity 300ms;
  width: 100px;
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
    <${StyleTransition}
      in="${count == 2}"
      appear="${count == 2}"
      duration=${300}
      styles=${{
        enter: { opacity: 0 },
        enterActive: { opacity: 1 },
        exitActive: { opacity: 0 },
      }}
    >
      <${Box} />
    <//>
  `
}
