import { styled } from 'goober'
import { html } from 'htm/preact'

const footer = styled('footer')`
  border-top: 1px solid ${({ theme }) => theme.background.tertiary};
  color: ${({ theme }) => theme.accent.tertiary};
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  margin-top: 1rem;
  overflow-wrap: break-word;
  padding: 1rem;
`

const span = styled('span')`
  display: inline-block;
`

export function Footer(props) {
  return html`
    <${footer}>
      <span>
        <${span}>
          © 2026, <a href="https://michaelturenne.com">michael turenne</a><//
        >

        <${span}> • all rights reserved<//>
      </span>
      <span>100% human made</span>
    <//>
  `
}
