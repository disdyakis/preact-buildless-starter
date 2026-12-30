import { styled } from 'goober'
import { html } from 'htm/preact'
import { StyleTransition } from 'preact-transitioning'
import { useState } from 'preact/hooks'
import { button } from '/components/native.js'

const Box = styled('div')`
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  width: 200px;
  cursor: pointer;

  & > h2 {
    margin: 0;
  }
`

const img = styled('img')`
  border-radius: 3px 3px 0 0;
  height: 200px;
  object-fit: cover;
`

const Wrapper = styled('div')`
  padding: 1rem;
`

const p = styled('p')`
  text-overflow: ellipsis;
  overflow: hidden;
  display: -webkit-box;
  /* Set this to the max number of lines you want */
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  margin-bottom: 0;
  max-height: 80px;
`

export function Card({ image, text, heading, onClick }) {
  return html`
    <${Box} onClick=${onClick}>
      <${img} src=${image} />
      <${Wrapper}>
        <h2>${heading}</h2>
        <${p}> ${text} <//>
      <//>
    <//>
  `
}
