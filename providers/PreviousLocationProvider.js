import { html } from 'htm/preact'
import { createContext } from 'preact'
import { useContext } from 'preact/hooks'
import { useLocation } from 'wouter-preact'
import { usePrevious } from '/hooks/usePrevious.js'

const PreviousLocationContext = createContext(null)

export const PreviousLocationProvider = ({ children }) => {
  const [location] = useLocation()
  const prevLocation = usePrevious(location)

  return html`<${PreviousLocationContext.Provider} value=${prevLocation}>
    ${children}
  <//>`
}

export const usePreviousLocation = () => {
  return useContext(PreviousLocationContext)
}
