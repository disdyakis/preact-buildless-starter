import { styled } from 'goober'
import { html } from 'htm/preact'
import { useState } from 'preact/hooks'
import { useLocation } from 'wouter-preact'
import { Card } from '/components/card.js'
import { useInterval } from '/hooks/useInterval.js'
import { usePreviousLocation } from '/providers/PreviousLocationProvider.js'
import { cards } from '/store/cards.js'

const Wrapper = styled('div')`
  display: grid;
  grid-template-columns: repeat(auto-fill, 200px);
  grid-gap: 1rem;
  justify-content: space-around;
`

function Blog() {
  const [_, navigate] = useLocation()
  const prevLocation = usePreviousLocation()
  const postId = /\/blog\/([\d]*)/g.exec(prevLocation)?.[1]
  const [firstRender, setFirstRender] = useState(true)
  useInterval(() => setFirstRender(false), 0)
  return html`
    <h1>Blog</h1>
    <${Wrapper}>
      ${cards.map(
        (props) =>
          html`<${Card}
            from=${firstRender && props.id == postId}
            onClick=${() => navigate(`/blog/${props.id}`, { transition: true })}
            key=${props.id}
            ...${props}
          />`
      )}
    <//>
  `
}

export default Blog
