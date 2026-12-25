- https://www.sammapix.com/blog/favicon-best-practices-2026
- https://farrelldan.github.io/ai-bot-directory/
- https://www.svgrepo.com

https://github.com/cryptpad/cryptpad-api-examples/tree/main
https://github.com/alloc/preact-in-motion
https://paletacolorpro.com/en/dark-mode-guide
https://paletacolorpro.com/en/dark-mode-converter
https://plausible.io/#pricing

1. npm i
2. python -m http.server
   2.a spin up apache server so the .htaccess can route urls correctly for the SPA

todo:

- style buttons/form elements
- basic animation/page(css) transitions
- check everything for a11y

notes:
structure:

- components
  - where preact components (using htm templating) go
- pages
  - where pages (components consumed by Router) go
- public
  - any static, non-js files (images/favicons, reset.css, etc.)
- theming: see styling section below
- .gitignore: tells git what files to ignore for version control purposes
- .htaccess: apache config file, used here only for modrewrite so that going to website.com/contact actually serves you the file website.com/index.html (necessary for the preact Router component to work as expected so you can refresh the page on website.com/contact and actually get served the contact page)
- app.js: main js file which does the following things:
  1.  creates the ThemeContext (from the goober package) so that the theme we build can be used by any component in the shadow DOM
  2.  creates the App component which is rendered into the #app div of index.html
  3.  inside of the App component, a listener is added for changes to whether the browser is requesting a light or dark theme (users probably won't ever notice this but it's nice to be able to switch from light to dark themes for testing purposes without refreshing)
  4.  goober's setup function is called before the preact render function which both provides the theme we import and allows goober to work
  5.  inside the App component this is where I put the Nav component and also where the preact Router definition lives (the Nav component is going to be on every page, hence why it's here, and I also wrote the Nav component so that it takes NavLinks as children, so you can define the links in Nav right next to where you're adding the pages and you don't have to switch between different files)
- humans.txt: https://humanstxt.org - i just think it's neat
- index.html: the actual webpage being served up
- llms.txt: a, probably futile, attempt to deter llms from scrapping the site, same with robots.txt. for anything with actual teeth you'll have to use something at the server/routing level
  - e.g. you could block user agents with .htaccess rules, but there's nothing stopping an llm scraper or an llm agent from just using a different user agent and disguising themselves as a normal chrome/safari/firefox user for instance
- package.json:
  list of packages used by the importmap in index.html, use npm i to install them into a node_modules folder in this directory
- README.md: this file
  styling:
- test pages: /typography, /color, /elements
- opinionated global css styling in themeing/global.js
  - header/typography scale is a minor second, sizing is all in rems with the base being 16px
  - generally trying to use accent color to indicate interactivity and accent2 for decorative/informational elements
  - scope/logic of this file is css styling that is not the purview of reset.css and has to do with base elements, i.e. how you want (mostly) every h1 to appear—there's no class or id level styling here
  - the other files in theme have to do with dark/light theme, as well as general theme parameters (e.g. a padding function so in a component you can say `${({theme}) => theme.padding(2)};` to define/use what's essentially a mixin relevant to your theme
  - lastly, colors is where i put all my colors, which gets used by the themes
- colors requirements
  - okay so primary on top of all three bgs needs to be legible
  - accent on bg[2] needs to be legible and background.primary on accent needs to be legible (mark)
  - accent/2 on background.primary needs to be legible (visited links, list markers)
  - colors used in code formatting theme need to be legible on bg[2]
  - currently using primary color @50% opacity for caption styling, should just be a grey that's legible on background.primary
