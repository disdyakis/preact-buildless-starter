import { createContext } from 'preact'
import { common } from './common.js'
import { GlobalStyles } from './global.js'
import { themes as t } from './themes.js'

const addCommon = (theme) => {
  return { ...common, ...theme }
}
const themes = {
  earthDark: addCommon(t.earth.dark),
  earthLight: addCommon(t.earth.light),
  forestDark: addCommon(t.forest.dark),
  forestLight: addCommon(t.forest.light),
  seaDark: addCommon(t.sea.dark),
  seaLight: addCommon(t.sea.light),
  spaceDark: addCommon(t.space.dark),
  spaceLight: addCommon(t.space.light),
}
themes.default = { dark: themes.forestDark, light: themes.forestLight }
const ThemeContext = createContext(themes.earthDark)

export { themes, GlobalStyles, ThemeContext }
