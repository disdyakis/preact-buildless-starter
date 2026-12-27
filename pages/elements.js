import { styled } from 'goober'
import { html } from 'htm/preact'
import { useContext } from 'preact/hooks'
import { button, select, input, textarea } from '/components/native.js'
import { ThemeContext } from '/theming/index.js'

const div = styled('div')`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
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
    gap: 2rem;
  }
  &:not([inline='true']) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
`
const legend = styled('legend')`
  color: ${({ theme }) => theme.accent.tertiary};
  fieldset[outline='true'] > & {
    margin-left: 1rem;
    padding: 0 1rem;
  }
`
const label = styled('label')`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0;
  color: ${({ theme }) => theme.accent.tertiary};

  span.error {
    height: 0;
    color: ${({ theme }) => theme.accent.secondary};
    font-size: smaller;
  }

  input[type='range'] {
    margin-top: 0.5625rem;
  }
  &:has(> input[type='checkbox'], > input[type='radio']) {
    flex-direction: row;
    align-items: center;
    gap: 1rem;

    &:not([accent]) {
      color: unset;
    }
  }
`

const form = styled('form')`
  display: grid;
  row-gap: 1rem;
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
    <h3>forms</h3>
    <${form} accept-charset="UTF-8">
      <${fieldset} outline inline>
        <${legend}>fieldset<//>
        <${label}>email:
          <${select} name="Enrollment Term" required>
            <option selected disabled value="">--select option--</option>
            <option value="option">option</option>
          </select>
        <//>
        <${label} accent for="subscribe">
          subscribe:
          <${input} type="checkbox" name="subscribe" />
        <//>
      <//>
      <${fieldset} inline>
        <${legend}>Which is the best color?<//>
        <${label} for="purple"><${input} name="colorOption" type="radio" id="purple" />Purple<//>
        <${label} for="aubergine"><${input} name="colorOption" type="radio" id="aubergine" />Aubergine<//>
        <${label} for="magenta"><${input} name="colorOption" type="radio" id="magenta" />Magenta<//>
        <${label} for="all"><${input} name="colorOption" type="radio" id="all" />All of the above<//>
      <//>
      <${fieldset}>
        <${legend}>Which is the best color?<//>
        <${label} for="red"><${input} name="group2" type="radio" id="red" />Purple<//>
        <${label} for="yellow"><${input} name="group2" type="radio" id="yellow" />Aubergine<//>
        <${label} for="blue"><${input} name="group2" type="radio" id="blue" />Magenta<//>
        <${label} for="none"><${input} name="group2" type="radio" id="none" />All of the above<//>
      <//>
      <${label} for="error">
        error
        <${input} type="text" id="d"/>
        <span class="error">this is an error</span>
      <//>
      <${label} for="beee">blue<${input} type="text" id="beee"/><//>
      <${label} for="a">red<${input} type="range" id="a"/><//>
      <${label} for="b">green<${input} type="color" id="b"/><//>
      <${label} for="b">green<${input} type="file" id="b"/><//>
      <${label} for="c">pink
        <${select} name="color" id="color">
          <option value="blue">Blue</option>
          <option value="white">White</option>
          <option value="pink">Pink</option>
          <option value="gold">Gold</option>
        <//>
      <//>
    <//>
  `
}

export default Elements
