import { createGlobalStyles } from 'goober/global'

export const GlobalStyles = createGlobalStyles`
  @media (prefers-reduced-motion) {
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*) {
      animation: none !important;
    }
  }
  main {
    view-transition-name: content;
  }
/* Apply view transitions to the named element */
::view-transition-image-pair(content) {
  overflow: hidden;
}

::view-transition-group(blog-header-1),
::view-transition-group(blog-img-1),
::view-transition-group(blog-text-1) {
  z-index: 10;
}

::view-transition-new(blog-header-1),
::view-transition-old(blog-header-1) {
  width: fit-content;
}

::view-transition-new(blog-text-1),
::view-transition-old(blog-text-1) {
  object-fit: none;
  object-position: left;
  width: fit-content;
  height: fit-content;
}

::view-transition-old(blog-box-1) {
  animation: explode 0.2s ease-out;
  animation-fill-mode: forwards;
}

::view-transition-new(blog-box-1) {
  animation: implode 0.2s ease-out;
  animation-fill-mode: forwards;
}

::view-transition-old(content) {
  animation: slide-out-left 0.5s ease-out;
  animation-fill-mode: forwards;
}

::view-transition-new(content) {
  animation: slide-in-right 0.5s ease-out;
}

.going-back::view-transition-old(content) {
  animation: slide-out-right 0.5s ease-out;
  animation-fill-mode: forwards;
}

.going-back::view-transition-new(content) {
  animation: slide-in-left 0.5s ease-out;
}

@keyframes slide-out-left {
  to {
    transform: translateX(-100%);
    opacity: 0;
  }
}

@keyframes explode {
  to {
    transform: scale(500%);
    transform-origin: center;
    opacity: 0;
  }
}

@keyframes implode {
  from {
    transform: scale(500%);
    transform-origin: left;
    opacity: 0;
  }
}

@keyframes slide-in-right {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
}

@keyframes slide-out-right {
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}

@keyframes slide-in-left {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
}
  /* css for high-level elements organized by structure */
  html,
  body {
    background-color: ${({ theme }) => theme.background.primary};
    color: ${({ theme }) => theme.foreground.primary};
    color-scheme: ${({ theme }) => theme.colorScheme};
    font-family: "Jost", sans-serif;
background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 700 700' width='700' height='700' opacity='1'%3E%3Cdefs%3E%3Cfilter id='nnnoise-filter' x='-20%25' y='-20%25' width='140%25' height='140%25' filterUnits='objectBoundingBox' primitiveUnits='userSpaceOnUse' color-interpolation-filters='linearRGB'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.05' numOctaves='4' seed='15' stitchTiles='stitch' x='0%25' y='0%25' width='100%25' height='100%25' result='turbulence'%3E%3C/feTurbulence%3E%3CfeSpecularLighting surfaceScale='17' specularConstant='0.7' specularExponent='20' lighting-color='%234c1d8e' x='0%25' y='0%25' width='100%25' height='100%25' in='turbulence' result='specularLighting'%3E%3CfeDistantLight azimuth='3' elevation='121'%3E%3C/feDistantLight%3E%3C/feSpecularLighting%3E%3CfeColorMatrix type='saturate' values='0' x='0%25' y='0%25' width='100%25' height='100%25' in='specularLighting' result='colormatrix'%3E%3C/feColorMatrix%3E%3C/filter%3E%3C/defs%3E%3Crect width='700' height='700' fill='transparent'%3E%3C/rect%3E%3Crect width='700' height='700' fill='%234c1d8e' filter='url(%23nnnoise-filter)'%3E%3C/rect%3E%3C/svg%3E");
  }
  body, body * {
    transition: all 1s;
  }
  body.preload, body.preload * {
    transition: none !important;
    animation-duration: 0s !important;
  }
  html {
    font-optical-sizing: auto;
  }
  #app {
    color: ${({ theme }) => theme.foreground.primary};
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-height: 100dvh;
    transition: 0.5s, min-height 0s;
  }
  main {
    align-self: center;
    flex: 1 0 auto;
    margin: 0 auto;
    max-width: 800px;
    padding: 0 1rem;
    width: 100%;
  }
  footer {
    flex-shrink: 0;
  }
  /* css alphabetized by tag */
  ::selection {
    background-color: ${({ theme }) => theme.foreground.primary};
    color: ${({ theme }) => theme.background.primary};
  }
  a {
    color: ${({ theme }) => theme.foreground.primary};
    text-decoration-color: color-mix(in oklab, ${({ theme }) => theme.foreground.primary} 50%, transparent);
  }
  @media (hover: hover) {
    a:hover {
      text-decoration-color: initial;
    }
  }
  a:visited {
    color: ${({ theme }) => theme.accent.primary};
  }
  a[href^="http://"], a[href^="https://"] {
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16px' height='16px' viewBox='0 0 24 24' style='cursor:pointer'%3E%3Cg stroke-width='2.1' stroke='%23${({ theme }) => theme.accent.primary.replace('#', '')}' fill='none' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='17 13.5 17 19.5 5 19.5 5 7.5 11 7.5'/%3E%3Cpath d='M14,4.5 L20,4.5 L20,10.5 M20,4.5 L11,13.5'/%3E%3C/g%3E%3C/svg%3E") center right no-repeat;
    padding-right: 18px;
  }
  a[href^="mailto:"] {
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14px' height='14px' viewBox='0 0 48 48'%3E%3Ctitle%3Email%3C/title%3E%3Cg fill='none' stroke='%23${({ theme }) => theme.accent.primary.replace('#', '')}' stroke-linejoin='round' stroke-width='4'%3E%3Cpath d='M4 39h40V9H4z'/%3E%3Cpath stroke-linecap='round' d='m4 9l20 15L44 9'/%3E%3Cpath stroke-linecap='round' d='M24 9H4v15m40 0V9H24'/%3E%3C/g%3E%3C/svg%3E") center right no-repeat;
    padding-right: 18px;
  }
  abbr, acronym {
    color: ${({ theme }) => theme.foreground.primary};
    text-decoration: underline 0.15rem dotted ${({ theme }) => theme.accent.primary};
  }
  button {
    touch-action: manipulation;
  }
  button, input, input *, select, textarea {
    font-family: "B612 Mono", monospace;
  }
  blockquote {
    padding: 1rem;
    margin: 1rem;
    border-left: 1px solid ${({ theme }) => theme.accent.secondary};
  }
  blockquote > cite {
    color: ${({ theme }) => theme.accent.tertiary};
  }
  caption {
    color: ${({ theme }) => theme.foreground.tertiary};
    display: block;
    font-size: 0.937rem;
    margin-bottom: 1rem;
    margin-top: -0.5rem;
  }
  cite, dfn { font-style: italic; }
  del {
    text-decoration-color: ${({ theme }) => theme.accent.secondary};
  }
  :is(h1, h2, h3, h4, h5, h6) {
    color: ${({ theme }) => theme.accent.tertiary};
    font-weight: 600;
    margin: 1rem 0;
  }
  :is(h1, h2, h3, h4, h5, h6):first-child {
    margin-top: 0;
  }
  hr + h1, hr + h2 {
    margin: 1rem 0 !important;
  }
  h1 {
    font-size: 1.383rem;
    font-weight: 700;
  }
  h2 { font-size: 1.383rem; }
  h3 { font-size: 1.296rem; }
  h4 { font-size: 1.138rem; }
  h5 { font-size: 1.067rem; }
  h6 {
    font-size: 1rem;
    font-weight: 600;
  }
  h5, h6 {
    font-style: italic;
  }
  small {
    font-size: 0.833rem;
  }
  hr {
    background: repeating-linear-gradient(90deg, ${({ theme }) => theme.accent.secondary} 0 3px, transparent 0px 18px);
    border: none;
    height: 2px;
    margin: 2rem auto;
    width: 80%;
  }
  .b612-regular {
  font-family: "B612", sans-serif;
  font-weight: 400;
  font-style: normal;
}

.b612-mono-regular {
  font-family: "B612 Mono", monospace;
  font-weight: 400;
  font-style: normal;
}

.b612-mono-bold {
  font-family: "B612 Mono", monospace;
  font-weight: 700;
  font-style: normal;
}

.b612-mono-regular-italic {
  font-family: "B612 Mono", monospace;
  font-weight: 400;
  font-style: italic;
}

.b612-mono-bold-italic {
  font-family: "B612 Mono", monospace;
  font-weight: 700;
  font-style: italic;
}
  ins {
    color: ${({ theme }) => theme.foreground.primary};
    text-decoration: underline 0.1rem wavy ${({ theme }) => theme.accent.secondary};
  }
  li > ul, li > ol {
    margin-left: 1rem;
  }
  li {
    margin: 0.25rem 0;
  }
  li::marker {
    color: ${({ theme }) => theme.accent.secondary};
  }
  mark {
    background-color: ${({ theme }) => theme.accent.primary};
    color: ${({ theme }) => theme.background.primary};
    font-style: italic;
    font-weight: bolder;
  }
  ol { list-style: inside decimal; }
  ol, ul {
    padding-inline-start: 1rem;
    text-indent: 1.4rem hanging;
  }
  p {
    font-size: 1rem;
    margin-bottom: 1rem;
  }
  pre, code, kbd, tt, var, samp {
    # background-color: color-mix(in oklab, ${({ theme }) => theme.background.primary} 75%, ${({ theme }) => theme.background.secondary} 25%);
    background-color: ${({ theme }) => theme.code.background};
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.background.tertiary};
    color: ${({ theme }) => theme.code.foreground};
    padding: 4px;
    font: 13px monospace;
  }
  pre {
    margin-bottom: 1rem;
    overflow-x: scroll;
    padding: 1rem;
    text-wrap-mode: nowrap;
    white-space: pre;
  }
  pre > code {
    background-color: unset;
    border: none;
    line-height: 1.5;
    padding: 0;
    text-wrap-mode: wrap;
  }
  table > caption {
    display: table-caption;
    margin: 0;
  }
  table {
    text-align: left;
    border-collapse: collapse;
    margin-bottom: 1rem;
    width: 100%;
    overflow-x: scroll;
  }
  tbody tr:nth-child(even) {
    background: color-mix(in srgb, ${({ theme }) => theme.background.tertiary}, transparent 60%);
  }
  tfoot {
    border-block: 2px solid;
    background: ${({ theme }) => theme.background.secondary};
  }
  th:first-child {
    position: sticky;
    inset-inline-start: 0;
  }
  th, caption {
    text-align: start;
  }
  th, td {
    padding: 0.25rem 0.75rem;
  }
  thead {
    border-block-end: 2px solid ${({ theme }) => theme.background.tertiary};
    background: ${({ theme }) => theme.background.secondary};
  }
  thead th:not(:first-child), td:not(:first-child) {
    text-align: end;
  }
  ul { list-style: inside; }

  /* css for microlighter theme */
  [data-syntax-theme="custom"] {
    --syntax-background: ${({ theme }) => theme.code.background};
    --syntax-foreground: ${({ theme }) => theme.code.foreground};
    --syntax-comment: ${({ theme }) => theme.code.alfa};
    --syntax-keyword: ${({ theme }) => theme.code.bravo};
    --syntax-operator: ${({ theme }) => theme.code.charlie};
    --syntax-string: ${({ theme }) => theme.code.bravo};
    --syntax-constant: ${({ theme }) => theme.code.delta};
    --syntax-function: ${({ theme }) => theme.code.delta};
    --syntax-type: ${({ theme }) => theme.code.echo};
    --syntax-variable: ${({ theme }) => theme.code.echo};
    --syntax-property: ${({ theme }) => theme.code.delta};
    --syntax-tag: ${({ theme }) => theme.code.charlie};
    --syntax-selector: ${({ theme }) => theme.code.foxtrot};
    --syntax-inserted: ${({ theme }) => theme.code.foxtrot};
    --syntax-deleted: ${({ theme }) => theme.code.bravo};
  }
`
