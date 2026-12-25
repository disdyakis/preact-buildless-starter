import { setup, styled } from 'goober'
import { h, html, render } from 'htm/preact'
import { LocationProvider, Route, Router, useLocation } from 'preact-iso'
import { useContext, useEffect, useState } from 'preact/hooks'
import { Counter } from '/components/counter.js'
import { Footer } from '/components/footer.js'
import { Nav, NavLink } from '/components/nav.js'
import { useStateWithSetter } from '/hooks/stateWithSetter.js'
import { Colors, NotFound, Typography, Elements } from '/pages/index.js'
import { GlobalStyles, ThemeContext, themes } from '/theming/index.js'

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
window.addEventListener('load', () => {
  document.body.classList.remove('preload')
})

function HeaderFooterRoutes() {
  return html`
    <${Nav}>
      <${NavLink} href="/">home<//>
      <${NavLink} href="/colors">colors<//>
      <${NavLink} href="/typography">typography<//>
      <${NavLink} href="/elements">elements<//>
    <//>
    <main>
      <${Router}>
        <${Route} path="/" component=${Counter} />
        <${Route} path="/typography" component=${Typography} />
        <${Route} path="/colors" component=${Colors} />
        <${Route} path="/elements" component=${Elements} />
        <${Route} default component=${NotFound} />
      <//>
    </main>
    <${Footer} />
  `
}

const matchTheme = (e, query) => {
  if (query.theme && Object.hasOwn(themes, query.theme)) {
    return themes[query.theme]
  }
  return e.matches ? themes.default.dark : themes.default.light
}

function App() {
  const { query } = useLocation()
  const [theme, setTheme] = useStateWithSetter(
    'setTheme',
    matchTheme(prefersDark, query)
  )
  useEffect(() => {
    prefersDark.addEventListener('change', function themeHandler(e) {
      setTheme(matchTheme(e, query), false)
    })
    return () => prefersDark.removeEventListener('change', themeHandler)
  }, [])
  return html`
    <${ThemeContext} value=${theme}>
      <${GlobalStyles} />
      <${Router}>
        <!-- <${Route} path="/a" component= /> -->
        <${Route} default path="/*" component=${HeaderFooterRoutes} />
      <//>
    <//>
  `
}

const useTheme = () => useContext(ThemeContext)
setup(h, undefined, useTheme)
render(
  html`<${LocationProvider}><${App} /><//>`,
  document.getElementById('app')
)
