import { styled } from 'goober'
import { html } from 'htm/preact'
import { useLocation } from 'wouter-preact'
import { Card } from '/components/card.js'
import { cards } from '/store/cards.js'

const Wrapper = styled('div')`
  display: grid;
  grid-template-columns: repeat(auto-fill, 200px);
  grid-gap: 1rem;
  justify-content: space-around;
`

function Blog() {
  const [_, navigate] = useLocation()
  return html`
    <h1>Blog</h1>
    <${Wrapper}>
      ${cards.map((props) => html`<${Card} onClick=${() => navigate(`/blog/${props.id}`, { transition: true })} key=${props.id} ...${props} />`)}
    <//>
  `
}

export default Blog
