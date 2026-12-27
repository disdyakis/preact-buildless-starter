import { styled } from 'goober'

const button = styled('button')`
  ${({ theme }) => theme.button()}
  &:disabled {
    ${({ theme }) => theme.disabled()}
  }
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
    place-content: center;
    appearance: none;
    transition: none;
    margin: 0;
    border-color: ${({ theme }) => theme.accent.primary};
    border-radius: 2px;
    background-color: ${({ theme }) => theme.background.primary};
    width: 1.15em;
    height: 1.15em;
    color: ${({ theme }) => theme.accent.primary};
    font: inherit;

    &::before {
      content: '';
    }
    &:checked {
      background-color: ${({ theme }) => theme.accent.primary};
      &::before {
        content: '✓';
        color: ${({ theme }) => theme.background.primary};
        font-size: 0.9rem;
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
    place-content: center;
    appearance: none;
    transition: none;
    margin: 0;
    border-color: ${({ theme }) => theme.accent.primary};
    border-radius: 50%;
    background-color: ${({ theme }) => theme.background.primary};
    height: 1.15em;
    color: ${({ theme }) => theme.accent.primary};
    font: inherit;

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
    border: none;
    border-radius: 8px;
    background-color: ${({ theme }) => theme.background.tertiary};
    padding: 0 !important;
    height: 0.5em;
    accent-color: ${({ theme }) => theme.accent.primary};

    &::-webkit-slider-runnable-track {
      margin: 0 -2px;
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
export { button, input, select, textarea }
