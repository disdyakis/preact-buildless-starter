import { styled } from 'goober'

const button = styled('button')`
  ${({ theme }) => theme.button()}
  &:disabled {
    ${({ theme }) => theme.disabled()}
  }
`
const fieldset = styled('fieldset')`
  display: flex;

  &[outline='true'] {
    border-style: solid;
    border-color: ${({ theme }) => theme.background.secondary};
    border-radius: 4px;
    padding: 1rem;
  }
  &:not([outline='true']) {
    border: 0;
  }
  &[inline='true'] {
    flex-direction: row;
    align-items: center;
    gap: 2rem;
  }
  &:not([inline='true']) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
`

const form = styled('form')`
  display: flex;
  flex-flow: row wrap;
  font-family: 'B612 Mono', monospace;
  font-size: 0.833rem;
  gap: 1rem 2rem;
`

const input = styled('input')`
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;
  color: ${({ theme }) => theme.foreground.primary};
  font-size: 0.833rem;
  height: 26px;
  transition: 100ms border-color;

  &:not(&[type='file']) {
    padding: 0.25rem 0.5rem;
  }
  &:not(:disabled)::placeholder {
    color: ${({ theme }) => theme.accent.primary};
  }
  &:not(&[type='range']):disabled,
  &[type='file']:disabled::file-selector-button {
    ${({ theme }) => theme.disabled()}
  }
  &[type='button'],
  &[type='reset'],
  &[type='submit'],
  &[type='image'],
  &[type='file']::file-selector-button {
    ${({ theme }) => theme.button()}
    cursor: pointer;
  }
  &[type='file']::file-selector-button {
    margin-right: 1rem;
    border: none;
    border-right: 1px solid ${({ theme }) => theme.background.tertiary};
    border-radius: 3px 0 0 3px;
    font-family: 'B612 Mono', monospace;
  }
  &[type='image'],
  &[type='color'] {
    box-sizing: content-box;
    padding: 0 0.25rem !important;
    height: 24px;
  }
  &[type='checkbox'] {
    display: grid;
    flex-grow: 0;
    flex-shrink: 0;
    place-content: center;
    appearance: none;
    transition: none;
    margin: 0;
    border-color: ${({ theme }) => theme.accent.primary};
    border-radius: 2px;
    background-color: ${({ theme }) => theme.background.primary};
    padding: 0 !important;
    width: 15px;
    height: 15px;
    color: ${({ theme }) => theme.accent.primary};

    &::before {
      content: '';
    }
    &:checked {
      background-color: ${({ theme }) => theme.accent.primary};
      &::before {
        content: '✓';
        color: ${({ theme }) => theme.background.primary};
        font-size: 1rem;
      }
    }
    &:disabled {
      border-color: ${({ theme }) => theme.background.tertiary};

      &:checked::before {
        color: ${({ theme }) => theme.foreground.disabled};
      }
    }
  }
  &[type='color'] {
    box-sizing: content-box;
    padding: 0 !important;
    &::-webkit-color-swatch {
      border: none;
      border-radius: 3px;
    }
    &::-webkit-color-swatch-wrapper {
      border: none;
      padding: 0;
    }
    &:disabled::-webkit-color-swatch-wrapper {
      opacity: 0.25;
    }
  }
  &[type='radio'] {
    display: grid;
    position: relative;
    flex-grow: 0;
    flex-shrink: 0;
    place-content: center;
    appearance: none;
    transition: none;
    margin: 0;
    border-color: ${({ theme }) => theme.accent.primary};
    border-radius: 50%;
    background-color: ${({ theme }) => theme.background.primary};
    padding: 0 !important;
    width: 15px;
    height: 15px;
    color: ${({ theme }) => theme.accent.primary};

    &:disabled {
      border-color: ${({ theme }) => theme.background.tertiary};

      &:checked::before {
        background-color: ${({ theme }) => theme.foreground.disabled};
      }
    }
  }
  &[type='radio']:checked::before {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    transform: scale(0.7);
    border-radius: 50%;
    background-color: ${({ theme }) => theme.accent.primary};
    content: '';
    color: ${({ theme }) => theme.background.primary};
  }
  &[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    outline: 1px solid ${({ theme }) => theme.background.tertiary};
    border: none;
    border-radius: 8px;
    background-color: ${({ theme }) => theme.background.secondary};
    padding: 0 !important;
    height: 0.5em;
    accent-color: ${({ theme }) => theme.accent.primary};

    &:disabled {
      background-color: ${({ theme }) => theme.background.disabled};
    }

    &::-webkit-slider-runnable-track {
      margin: 0 -2px;
    }

    &[type='range']::-webkit-slider-thumb {
      position: relative;
      z-index: 5;
    }
  }

  @media (hover: hover) {
    &[type='checkbox']:hover {
      background-color: ${({ theme }) => theme.background.secondary};
    }
    &[type='checkbox']:checked:hover {
      background-color: ${({ theme }) => theme.accent.tertiary};
    }
    &[type='radio']:hover {
      background-color: ${({ theme }) => theme.background.secondary};
    }
    &[type='radio']:checked:hover::before {
      background-color: ${({ theme }) => theme.accent.tertiary};
    }
  }
`

const label = styled('label')`
  align-items: flex-start;
  color: ${({ theme }) => theme.accent.tertiary};
  display: inline-flex;
  flex-direction: column;
  gap: 0;

  span.error,
  span.value {
    height: 0;
    font-size: smaller;
  }
  span.error {
    color: ${({ theme }) => theme.accent.secondary};
  }
  span.value {
    color: ${({ theme }) => theme.foreground.primary};
  }

  &:has(input[type='range']):has(span.value) {
    justify-content: space-between;
    span.value {
      align-self: flex-end;
      margin-bottom: 4px;
    }
  }
  &:has(> input[type='checkbox'], > input[type='radio']) {
    flex-direction: row;
    align-items: center;
    gap: 1rem;

    &:not([accent]) {
      color: unset;
    }
  }
  &:not(:has(> input[type='checkbox'], > input[type='radio'])) {
    & > :first-child {
      margin-top: 0.25rem;
    }
  }
`

const legend = styled('legend')`
  color: ${({ theme }) => theme.accent.tertiary};
  padding-bottom: 1rem;

  fieldset[outline='true'] > & {
    margin-left: 1rem;
    padding: 0 1rem;
  }
`

const select = styled('select')`
  appearance: base-select;
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;
  color: ${({ theme }) => theme.foreground.primary};
  font-size: 0.833rem;
  height: 26px;
  padding: 0.25rem 0.5rem;
  transition: 100ms border-color;

  &::picker-icon {
    content: '⌄';
    line-height: 0.75em;
  }
  &:disabled {
    ${({ theme }) => theme.disabled()}
  }
`

const textarea = styled('textarea')`
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;
  color: ${({ theme }) => theme.foreground.primary};
  font-size: 0.833rem;
  padding: 0.5rem;
  transition: none;

  &:disabled {
    ${({ theme }) => theme.disabled()}
  }
`
export { button, fieldset, form, input, label, legend, select, textarea }
