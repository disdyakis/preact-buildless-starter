import { styled } from 'goober'
import { html } from 'htm/preact'

const footer = styled('footer')`
  border-top: 1px solid ${({ theme }) => theme.background.tertiary};
  display: flex;
  justify-content: space-between;
  padding: 1rem;
`

export function Footer(props) {
  return html`
    <${footer}>
      <span
        >© 2026, <a href="https://michaelturenne.com">michael turenne</a> • all
        rights reserved</span
      >
      <span>100% human made</span>
    <//>
  `
}
