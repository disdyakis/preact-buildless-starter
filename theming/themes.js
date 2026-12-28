import { earth, forest, sea, space } from './colors.js'

function colorsToLightTheme(palette) {
  return {
    colorScheme: 'light',
    foreground: {
      primary: palette.A[0],
      secondary: palette.A[1],
      tertiary: palette.A[2],
      disabled: palette.C[3],
    },
    background: {
      primary: palette.B[7],
      secondary: `color-mix(in lab, ${palette.B[7]} 75%, ${palette.B[6]} 25%)`,
      tertiary: palette.B[6],
      disabled: palette.C[6],
    },
    accent: {
      primary: palette.B[1],
      secondary: palette.D[2],
      tertiary: `color-mix(in lab, ${palette.A[1]} 50%, ${palette.D[2]} 50%)`,
    },
    code: {
      foreground: palette.A[0],
      background: `color-mix(in lab, ${palette.B[7]} 85%, ${palette.B[6]} 15%)`,
      alfa: palette.A[2],
      bravo: palette.D[2],
      charlie: palette.D[0],
      delta: palette.B[2],
      echo: palette.D[1],
      foxtrot: palette.B[0],
    },
  }
}

function colorsToDarkTheme(palette) {
  return {
    colorScheme: 'dark',
    foreground: {
      primary: palette.C[7],
      secondary: palette.C[6],
      tertiary: palette.C[5],
      disabled: palette.C[2],
    },
    background: {
      primary: palette.A[0],
      secondary: palette.A[1],
      tertiary: palette.A[2],
      disabled: `hsl(from ${palette.A[1]} h calc(s/2) l)`,
    },
    accent: {
      primary: palette.B[5],
      secondary: palette.D[3],
      tertiary: `color-mix(in lab, ${palette.C[7]} 50%, ${palette.D[3]} 50%)`,
    },
    code: {
      foreground: palette.C[7],
      background: `color-mix(in lab, ${palette.A[0]} 50%, ${palette.A[1]} 50%)`,
      alfa: palette.C[5],
      bravo: palette.B[4],
      charlie: palette.B[5],
      delta: palette.D[4],
      echo: palette.B[6],
      foxtrot: palette.B[5],
    },
  }
}

const themes = {
  earth: {
    dark: colorsToDarkTheme(earth),
    light: colorsToLightTheme(earth),
  },
  forest: {
    dark: colorsToDarkTheme(forest),
    light: colorsToLightTheme(forest),
  },
  sea: {
    dark: colorsToDarkTheme(sea),
    light: colorsToLightTheme(sea),
  },
  space: {
    dark: colorsToDarkTheme(space),
    light: colorsToLightTheme(space),
  },
}

export { themes }
