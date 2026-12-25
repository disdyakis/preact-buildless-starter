import { styled } from 'goober'
import { html } from 'htm/preact'
import { Fragment } from 'preact'
import { useCallback, useContext } from 'preact/hooks'
import { ThemeContext, themes } from '/theming/index.js'

const wrapper = styled('div')`
  display: flex;
  justify-content: center;
`
const h3 = styled('h3')`
  color: ${({ theme }) => theme.accent.primary};
  cursor: pointer;
  display: inline-block;
  text-decoration: underline;

  &:first-of-type {
    margin-top: 0;
  }
`
const color = styled('div')`
  background-color: ${({ color }) => color};
  border: 1px solid ${({ theme }) => theme.foreground.primary};
  height: 50px;
  transition: border-color 1s;
  width: 50px;
`

function Theme({ onClick, theme: { foreground, background, accent } }) {
  const colors = [
    ...Object.values(background),
    ...Object.values(foreground),
    ...Object.values(accent),
  ]
  return html`
    <${wrapper} onClick=${onClick}>
      ${colors.map((c) => html`<${color} color="${c}" />`)}
    <//>
  `
}

function Colors() {
  const { setTheme } = useContext(ThemeContext)
  const changeTheme = (theme) => {
    setTheme({ ...theme, setTheme })
  }
  return html`
    <${Fragment}>
      <h1>Colors</h1>
      <h2>Themes</h2>
      ${Object.entries(themes)
        .filter(([key, theme]) => key != 'default')
        .map(
          ([key, theme]) => html`
            <${Fragment}>
              <${h3} onClick=${() => changeTheme(theme)}>${key}<//>
              <${Theme} onClick=${() => changeTheme(theme)} theme=${theme} />
            <//>
          `
        )}
      <br />
    <//>
  `
}

export default Colors
