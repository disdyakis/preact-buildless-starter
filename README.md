# Preact Buildless Starter

[![Preact](https://img.shields.io/badge/Preact-673AB8?logo=preact&logoColor=fff)](#)&nbsp;&nbsp;[![version](https://img.shields.io/badge/version-0.1.0-blue)](#)&nbsp;&nbsp;[![CC BY-NC-SA 4.0][cc-by-nc-sa-shield]][cc-by-nc-sa]&nbsp;&nbsp;[![No AI](https://custom-icon-badges.demolab.com/badge/No%20AI-2f2f2f?logo=non-ai&logoColor=white)](#)&nbsp;&nbsp;[![fuck ice](https://custom-icon-badges.demolab.com/badge/Fuck%20ICE-grey?logo=fuck-ice)](#)

starter for a buildless preact project with the following features:

- buildless preact development (preact)
- routing (wouter)
- css-in-js (goober)
- syntax highlighting (minlighter)

## getting started

the easiest way to start development is just any basic server setup, like running `python -m http.server`—but, if you're on a non-root route and refresh, you'll get a 404. to fix this, i've added a simple .htaccess file for apache servers that redirects 404s to index.html

## todo:

- a11y audit
- productionizing guide
  - script/syntax to prune or ignore all dev-specific files for uploading
    - node_modules, README.md, package.json, LICENSE, .gitignore, .git
  - just to have it/to test performance gains, you can run the javascript and css through a minimizer

## productionizing:

### things to change

\[mainly just have to search for XXX throughout the project\]

- humans.txt: update or delete
- index.html:
  - update description meta tag
  - update title tag
- public/manifest.webmanifest
  - update name, short_name, and start_url

### fonts

- [use system font stack if possible](https://github.com/system-fonts/modern-font-stacks#monospace-slab-serif)
  - system font stack for pwas
  - ```js
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
    ```
- otherwise, [web-font optimization guide](https://www.debugbear.com/blog/website-font-performance)

### saas providers

- analytics: https://umami.is/pricing
  - free hobby tier
  - gdpr compliant
- cdn: https://bunny.net/pricing/cdn
  - $1/month minimum
  - gdpr compliant

## notes:

### migrating from react

the main two differences between this and a react project are:

1. the use of ES modules

   - so you'll have to add modules to the importmap in index.html

2. the use of htm templates instead of jsx

   - [github.com/developit/htm](https://github.com/developit/htm)

### useful reading/guides

- [preact buildless guide](https://preactjs.com/guide/v11/no-build-workflows)
- [buildless preact + routing](https://ricardoanderegg.com/posts/preact-without-build-step-including-routing/)
- [setting up local apache server on mac](https://medium.com/@abhijithgopan11/setting-up-a-local-server-on-macos-with-apache-e2ede03f4a5)
- [view transitions api](https://piccalil.li/blog/some-practical-examples-of-view-transitions-to-elevate-your-ui/)
- [smoother view transitions api animations](https://jakearchibald.com/2024/view-transitions-handling-aspect-ratio-changes/)

### project structure

- assets: non-favicon media assets
- components: preact components
- pages: components consumed by Router
- public: static, non-js files (images/favicons, reset.css, etc.)
- theming: see styling section below
- app.js: main js file which does the following things:
  1.  creates the ThemeContext so that the theme we build can be used by any component in the shadow DOM
  2.  creates the App component which is rendered into the #app div of index.html
  3.  adds a listener for changes to whether the browser is requesting a light or dark theme
  4.  routers, nav, and footer behavior and structure is defined
- humans.txt: https://humanstxt.org - i just think it's neat
- index.html: the actual webpage being served up
- llms.txt: a, probably futile, attempt to deter llms from scrapping the site, same with robots.txt. for anything with actual teeth you'll have to use something at the server/routing level

### styling

- themeing/global.js
  - opinionated global css styling
  - header/typography scale is a minor second. sizing is all in rems with the base being 16px
- theming/colors.js
  - definition of colors (current themes are from https://base2t.one)
- theming/common.js
  - this is where you can define any non-color values or mixins to use in multiple components
- theming/themes.js
  - this is where the base colors from ./colors.js are converted into light and dark color themes
- theming/index.js
  - combines color themes from themes.js with the export from common.js
  - exports those new themes, the ThemeContext object, and GlobalStyles from ./global.js
- theme:
  - the theme is made up of three color types (foreground, background, accent)
  - a11y requirements:
    - foreground.primary needs to be legible on all background colors
    - all accent colors need to be legible on background.primary
    - accent.primary needs to be legible on background.tertiary
    - background.primary needs to be legible on accent.primary (\<mark> tag)
  - generally accent.primary color indicates interactivity, accent.secondary for decorative/informational elements, and accent.tertiary for headings/other text

### other resources used

- https://www.sammapix.com/blog/favicon-best-practices-2026
- https://farrelldan.github.io/ai-bot-directory/
- https://www.svgrepo.com
- https://hail2u.github.io/mn/
- https://a11y-style-guide.com/style-guide/section-general.html

### bookmarks (potential future todos/forks)

- https://github.com/cryptpad/cryptpad-api-examples
- https://github.com/alloc/preact-in-motion
- https://declarative-dragging.github.io

## License

[preact-buildless-starter](https://github.com/disdyakis/preact-buildless-starter) © 2026 by [michael turenne](https://michaelturenne.com) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)&nbsp;<img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt=""  width=16>&nbsp;<img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt=""  width=16>&nbsp;<img src="https://mirrors.creativecommons.org/presskit/icons/nc.svg" alt="" width=16>&nbsp;<img src="https://mirrors.creativecommons.org/presskit/icons/sa.svg" alt="" width=16>

[cc-by-nc-sa]: http://creativecommons.org/licenses/by-nc-sa/4.0/
[cc-by-nc-sa-shield]: https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg
