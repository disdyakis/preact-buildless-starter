import { setup, styled } from 'goober'
import { h, html, render } from 'htm/preact'
import { useContext, useEffect, useState } from 'preact/hooks'
import { flushSync } from 'react-dom'
import {
  useSearchParams,
  Switch,
  Router,
  Route,
  useLocation,
} from 'wouter-preact'
import { Counter } from '/components/counter.js'
import { Footer } from '/components/footer.js'
import { Nav, NavLink } from '/components/nav.js'
import { useStateWithSetter } from '/hooks/stateWithSetter.js'
import {
  Colors,
  Blog,
  BlogPost,
  NotFound,
  Typography,
  Elements,
} from '/pages/index.js'
import { PreviousLocationProvider } from '/providers/PreviousLocationProvider.js'
import { GlobalStyles, ThemeContext, themes } from '/theming/index.js'

const pages = [
  { path: '/', linkText: 'home', component: Counter },
  { path: '/colors', linkText: 'colors', component: Colors },
  { path: '/typography', linkText: 'typography', component: Typography },
  { path: '/elements', linkText: 'elements', component: Elements },
  { path: '/blog', linkText: 'blog', component: Blog },
]
const pagesIndex = pages.entries().reduce((acc, [key, entry]) => {
  acc[entry.path] = key
  return acc
}, {})
const aroundNav = (navigate, to, options) => {
  if (!document.startViewTransition) {
    navigate(to, options)
    return
  }
  const from = window.location.pathname
  const isGoingBack = pagesIndex[to] < pagesIndex[from]
  document.documentElement.classList.toggle('going-back', isGoingBack)
  document
    .startViewTransition(() => {
      flushSync(() => {
        navigate(to, options)
      })
    })
    .finished.then(() => {
      document.documentElement.classList.remove('going-back')
    })
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
window.addEventListener('load', () => {
  document.body.classList.remove('preload')
})

function HeaderFooterRoutes() {
  const { path } = useLocation()
  return html`
    <${Router} aroundNav=${aroundNav}>
      <${PreviousLocationProvider}>
        <${Nav}>
          ${pages.map(
            ({ path, linkText }) =>
              html`<${NavLink} key=${linkText} href=${path}>${linkText}<//>`
          )}
        <//>
        <main>
          <${Switch}>
            ${pages.map(
              (page) =>
                html`<${Route} key=${page.linkText} path=${page.path}>
                  <${page.component} />
                <//>`
            )}
            <${Route} path="/blog/:id" component=${BlogPost} />
            <${Route} default component=${NotFound} />
          <//>
        </main>
        <${Footer} />
      <//>
    <//>
  `
}

const matchTheme = (e, query) => {
  const theme = query.get('theme')
  if (theme && Object.hasOwn(themes, theme)) {
    return themes[theme]
  }
  return e.matches ? themes.default.dark : themes.default.light
}

function App() {
  const [searchParams] = useSearchParams()
  const [theme, setTheme] = useStateWithSetter(
    'setTheme',
    matchTheme(prefersDark, searchParams)
  )
  useEffect(() => {
    prefersDark.addEventListener('change', function themeHandler(e) {
      setTheme(matchTheme(e, searchParams), false)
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
render(html`<${App} />`, document.getElementById('app'))
