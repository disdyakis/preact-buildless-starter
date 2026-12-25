import { styled } from 'goober'
import { html } from 'htm/preact'

const btn = styled('button')`
  ${({ theme }) => theme.border()};
  background-color: ${({ theme }) => theme.background.primary};
  color: ${({ theme }) => theme.foreground.primary};
  height: 24px;
  line-height: 0px;
  width: 24px;
`

export function Button({ action, children }) {
  return html`<${btn} onClick=${action}>${children}<//>`
}
