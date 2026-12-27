import { styled } from 'goober'
import { html } from 'htm/preact'
import { useContext } from 'preact/hooks'
import { ThemeContext } from '/theming/index.js'

const div = styled('div')`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`

const button = styled('button')`
  ${({ theme }) => theme.button()}
  &:disabled {
    ${({ theme }) => theme.disabled()}
  }
`

const input = styled('input')`
  &[type='button'],
  &[type='reset'],
  &[type='submit'],
  &[type='image'],
  &[type='file']::file-selector-button {
    ${({ theme }) => theme.button()}
    cursor: pointer;
  }
  &[type='image'] {
    box-sizing: content-box;
  }
  &[type='file']::file-selector-button {
    margin-right: 1rem;
    border: none;
    border-right: 1px solid ${({ theme }) => theme.background.tertiary};
    border-radius: 3px 0 0 3px;
    font-family: 'B612 Mono', monospace;
  }
  &:not(&[type='file']) {
    padding: 0.25rem 0.5rem;
  }
  &[type='color'] {
    box-sizing: content-box;
    padding: 0 !important;
    &::-webkit-color-swatch-wrapper {
      border: none;
      padding: 0;
    }
    &:disabled::-webkit-color-swatch-wrapper {
      opacity: 0.25;
    }
    &::-webkit-color-swatch {
      border: none;
      border-radius: 3px;
    }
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

    &:disabled {
      border-color: ${({ theme }) => theme.background.tertiary};

      &:checked::before {
        color: ${({ theme }) => theme.foreground.disabled};
      }
    }
  }
  &[type='checkbox']::before {
    content: '';
  }
  &[type='checkbox']:checked {
    background-color: ${({ theme }) => theme.accent.primary};
  }
  &[type='checkbox']:checked::before {
    content: '✓';
    color: ${({ theme }) => theme.background.primary};
    font-size: 0.9rem;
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

  transition: 100ms border-color;
  font-size: 0.833rem;
  color: ${({ theme }) => theme.foreground.primary};
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;

  &:not(:disabled)::placeholder {
    color: ${({ theme }) => theme.accent.primary};
  }

  &:not(&[type='range']):disabled,
  &[type='file']:disabled::file-selector-button {
    ${({ theme }) => theme.disabled()}
  }
`

const select = styled('select')`
  &::picker-icon {
    content: '⌄';
    line-height: 0.75em;
  }

  &:disabled {
    ${({ theme }) => theme.disabled()}
  }
  appearance: base-select;
  font-size: 0.833rem;
  padding: 0.25rem 0.5rem;
  color: ${({ theme }) => theme.foreground.primary};
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;
  transition: 100ms border-color;
`

const textarea = styled('textarea')`
  font-size: 0.833rem;
  padding: 0.5rem;
  color: ${({ theme }) => theme.foreground.primary};
  background-color: ${({ theme }) => theme.background.secondary};
  border: 1px solid ${({ theme }) => theme.background.tertiary};
  border-radius: 4px;
  transition: none;

  &:disabled {
    ${({ theme }) => theme.disabled()}
  }
`

function Elements() {
  const theme = useContext(ThemeContext)
  return html`
    <h1>elements</h1>
    <h3>inputs</h3>
    <${div}>
      <${button}>button<//>
      <${input} type="date" name="date" id="date" />
      <${input} type="datetime" name="datetime" id="datetime" />
      <${input} type="email" placeholder="email@aldf.com" name="email" id="email" />
      <${input} type="password" name="password" id="password" />
      <${input} type="file" name="file" id="file" />
      <${input} type="week" name="week" id="week" />
      <${input} type="button" value="click" />
      <${input} type="checkbox" name="checkbox" id="checkbox" />
      <${input} type="color" name="color" id="color" />
      <${input} type="url" name="url" id="url" />
      <${input} type="time" name="time" id="time" />
      <${input} type="text" name="text" id="text" />
      <${textarea} name="" id="" cols="30" rows="10"></textarea>
      <${input} type="tel" name="tel" id="tel" />
      <${input} type="submit" value="submit" />
      <${input} type="search" name="search" id="search" />
      <${input} type="reset" value="reset" />
      <${input} type="range" name="range" id="range" />
      <${input} type="radio" name="radio" id="radio" />
      <${input} type="radio" name="radio" id="radio" />
      <${input} type="number" name="number" id="number" />
      <${input} type="month" name="month" id="month" />
      <${input}
        type="image"
        width="16px"
        height="16px"
        src=${`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800px%22%20height%3D%22800px%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%3E%0A%3Cg%20id%3D%22Interface%20%2F%20Download%22%3E%0A%3Cpath%20id%3D%22Vector%22%20d%3D%22M6%2021H18M12%203V17M12%2017L17%2012M12%2017L7%2012%22%20stroke%3D%22%23${theme.background.primary.replace('#', '')}%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E`}
        alt="emoji"
      />
      <${input} type="hidden" name="hidden" />
      <${select} name="color" id="color">
        <option value="blue">Blue</option>
        <option value="white">White</option>
        <option value="pink">Pink</option>
        <option value="gold">Gold</option>
      <//>
    <//>

    <h3>disabled</h3>
    <${div}>
      <${button} disabled>button<//>
      <${input} disabled type="date" name="date" id="date" />
      <${input} disabled type="email" placeholder="email@aldf.com" name="email" id="email" />
      <${input} disabled type="file" name="file" id="file" />
      <${input} disabled type="button" value="click" />
      <${input} disabled type="checkbox" name="checkbox" id="checkbox" />
      <${input} disabled checked type="checkbox" name="checkbox" id="checkbox" />
      <${input} disabled type="color" name="color" id="color" />
      <${textarea} disabled cols="30" rows="10"><//>
      <${input} disabled type="submit" value="submit" />
      <${input} disabled type="reset" value="reset" />
      <${input} disabled type="range" name="range" id="range" />
      <${input} disabled checked type="radio" name="radio" id="radio" />
      <${input} disabled type="radio" name="radio" id="radio" />
      <${input} disabled
        type="image"
        width="16px"
        height="16px"
        src=${`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800px%22%20height%3D%22800px%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%3E%0A%3Cg%20id%3D%22Interface%20%2F%20Download%22%3E%0A%3Cpath%20id%3D%22Vector%22%20d%3D%22M6%2021H18M12%203V17M12%2017L17%2012M12%2017L7%2012%22%20stroke%3D%22%23${theme.foreground.disabled.replace('#', '')}%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E`}
        alt="emoji"
      />
      <${select} disabled name="color" id="color">
        <option value="blue">Blue</option>
        <option value="white">White</option>
        <option value="pink">Pink</option>
        <option value="gold">Gold</option>
      <//>
    <//>
  `
}

export default Elements
