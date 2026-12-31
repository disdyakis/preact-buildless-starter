import { styled } from 'goober'
import { html } from 'htm/preact'
import { Card } from '/components/card.js'
import { cards } from '/store/cards.js'

const card = {
  id: 2,
  heading: 'cherry',
  image:
    'https://images.immediate.co.uk/production/volatile/sites/30/2023/07/Cherries-02-d6ba13e.jpg',
  text: 'Curabitur ornare odio id malesuada condimentum. Nulla quis dui commodo erat fermentum venenatis. Nam accumsan velit diam. Suspendisse sed faucibus diam. Aenean in imperdiet dolor. Sed sed imperdiet nulla. Suspendisse vitae purus lacus. Mauris risus mauris, pretium eget risus at, sollicitudin euismod metus. Vivamus aliquam massa nec magna tempor, vitae porttitor ante gravida.',
}
function BlogPost({ params }) {
  const card = cards.find((a) => a.id == params.id)
  return html`
    <div id="blog-card${id}">
      <img
        data-view-transition-name="blog-img"
        style="margin: 0 auto; max-width: 250px"
        src=${card.image}
      />
      <h1 data-view-transition-name="blog-header">${card.heading}</h1>
      <p class="post" data-view-transition-name="blog-text">${card.text}</p>
    </div>
  `
}

export default BlogPost
