import { styled } from 'goober'
import { html } from 'htm/preact'
import { useState } from 'preact/hooks'
import { Card } from '/components/card.js'
import { cards } from '/store/cards.js'

function BlogPost({ params }) {
  const card = cards.find((a) => a.id == params.id)
  return html`
    <img
      style="view-transition-name: blog-img; margin: 0 auto; max-width: 250px"
      src=${card.image}
    />
    <h1 style="view-transition-name: blog-header;">${card.heading}</h1>
    <p class="post" style="view-transition-name: blog-text;">${card.text}</p>
  `
}

export default BlogPost
