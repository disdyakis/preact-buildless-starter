import { html } from 'htm/preact'
import { input, label } from '/components/native.js'

export function Slider({ caption, value, inputProps, ...props }) {
  return html`
    <${label} ...${props}>
      ${caption}
      <${input} type="range" ...${inputProps} />
      <span class="value">${inputProps.value}</span>
    <//>
  `
}
