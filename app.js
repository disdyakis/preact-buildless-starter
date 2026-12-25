import { setup, styled } from 'goober'
import { h, html, render } from 'htm/preact'
import { Fragment } from 'preact'
import { LocationProvider, Route, Router, useLocation } from 'preact-iso'
import { useContext, useEffect, useState } from 'preact/hooks'
import { Counter } from '/components/counter.js'
import { Footer } from '/components/footer.js'
import { Nav, NavLink } from '/components/nav.js'
import { useStateWithSetter } from '/hooks/stateWithSetter.js'
import { Colors, NotFound, Typography } from '/pages/index.js'
import { GlobalStyles, ThemeContext, themes } from '/theming/index.js'

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')

function WithHeaderFooter() {
  return html`
    <${Fragment}>
      <${Nav}>
        <${NavLink} href="/">home<//>
        <${NavLink} href="/colors">colors<//>
        <${NavLink} href="/typography">typography<//>
      <//>
      <main>
        <${Router}>
          <${Route} path="/" component=${Counter} />
          <${Route} path="/typography" component=${Typography} />
          <${Route} path="/colors" component=${Colors} />
          <${Route} default component=${NotFound} />
        <//>
      </main>
      <${Footer} />
    <//>
  `
}

function A() {
  return html`<h2>Test!</h2>`
}

const matchTheme = (e, query, setTheme) => {
  const newTheme = (e) =>
    e.matches ? { ...themes.earthDark } : { ...themes.earthLight }
  if (query.theme && Object.hasOwn(themes, query.theme)) {
    return { ...themes[query.theme], setTheme }
  } else {
    return newTheme(prefersDark)
  }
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
        <${Route} path="/a" component=${A} />
        <${Route} default path="/*" component=${WithHeaderFooter} />
      <//>
    <//>
  `
}

const useTheme = () => useContext(ThemeContext)
setup(h, undefined, useTheme)
render(html`<${LocationProvider}><${App} /><//`, document.getElementById('app'))
