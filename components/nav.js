import { styled } from 'goober'
import { html } from 'htm/preact'
import { Link, useLocation } from 'wouter-preact'

const nav = styled('nav')`
  display: flex;
  gap: 1rem;
  padding: 1rem 1rem 0;

  a:not(:last-of-type)::after {
    display: inline-block;
    position: relative;
    left: 0.5rem;
    vertical-align: middle;
    pointer-events: none;
    content: '•';
    color: ${({ theme }) => theme.foreground.primary};
    line-height: 10px;
  }
`

const StyledLink = styled(Link)`
  transition: all 250ms;
  &:visited {
    color: ${({ theme }) => theme.foreground.primary};
  }
  &[active] {
    pointer-events: none;
    color: ${({ theme }) => theme.accent.primary};
    text-decoration: none;
  }
`

function Nav({ children }) {
  return html`<${nav}>${children}<//>`
}

function NavLink({ children, href }) {
  const [path] = useLocation()
  const active = path === href
  return html`
    <${StyledLink} href=${href} active=${active} tabindex="${active ? -1 : 0}">
      ${children}
    <//>
  `
}

export { Nav, NavLink }
