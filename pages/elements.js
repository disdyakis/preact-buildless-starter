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
  background-color: ${({ theme }) => theme.accent.primary};
  border: 1px solid ${({ theme }) => theme.accent.secondary};
  border-radius: 4px;
  color: ${({ theme }) => theme.background.primary};
  font-weight: 400;
  padding: 0.25rem 0.5rem;
  transition: 100ms background-color;

  &:hover {
    background-color: ${({ theme }) => theme.accent.secondary};
    font-weight: 700;
  }

  &::after {
    visibility: hidden;
    height: 0;
    overflow: hidden;
    pointer-events: none;
    content: attr(data-text);
    font-weight: 700;
    user-select: none;
    @media speech {
      display: none;
    }
  }
`

function Elements() {
  const theme = useContext(ThemeContext)
  return html`
    <h1>elements</h1>
    <h3>inputs</h3>
    <${div}>
      <${button}>button<//>
      <input type="date" name="date" id="date" />
      <!-- for the input type date -->
      <input type="datetime" name="datetime" id="datetime" />
      <!-- for both date and time -->
      <input type="email" name="email" id="email" />
      <!-- for email input -->
      <input type="password" name="password" id="password" />
      <!-- to enter password -->
      <input type="file" name="file" id="file" />
      <!-- to upload file -->
      <input type="week" name="week" id="week" />
      <!-- to enter the week -->
      <input type="button" value="click" />
      <!-- for the input button -->
      <input type="checkbox" name="checkbox" id="checkbox" />
      <!-- to select multiple inputs -->
      <input type="color" name="color" id="color" />
      <!-- to pic the color -->
      <input type="url" name="url" id="url" />
      <!-- for the https url inputs -->
      <input type="time" name="time" id="time" />
      <!-- to select the time -->
      <input type="text" name="text" id="text" />
      <!-- for the text input only for limited characters -->
      <textarea name="" id="" cols="30" rows="10"></textarea>
      <!-- text range could be managable with the cols and rows value -->
      <input type="tel" name="tel" id="tel" />
      <!-- takes only mobile numbers -->
      <input type="submit" value="submit" />
      <!-- to submit the form -->
      <input type="search" name="search" id="search" />
      <!-- for search functionality -->
      <input type="reset" value="reset" />
      <!-- resets the given inputs to its original state -->
      <input type="range" name="range" id="range" />
      <!-- kind of progress bar that tells the range -->
      <input type="radio" name="radio" id="radio" />
      <input type="radio" name="radio" id="radio" />
      <!-- we can choose only one input from many -->
      <input type="number" name="number" id="number" />
      <!-- takes only numeric values -->
      <input type="month" name="month" id="month" />
      <!-- takes the month as input-->
      <input
        type="image"
        width="20px"
        height="20px"
        src=${`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800px%22%20height%3D%22800px%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%3E%0A%3Cg%20id%3D%22Interface%20%2F%20Download%22%3E%0A%3Cpath%20id%3D%22Vector%22%20d%3D%22M6%2021H18M12%203V17M12%2017L17%2012M12%2017L7%2012%22%20stroke%3D%22%23${theme.accent.primary.replace('#', '')}%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E`}
        alt="emoji"
      />
      <!-- image as input and alt text should be must and should the image is from my local folder -->
      <input type="hidden" name="hidden" />
      <!-- will hide the input -->
      <select name="color" id="color">
        <!-- will select the input from the dropdown -->
        <option value="blue">Blue</option>
        <option value="white">White</option>
        <option value="pink">Pink</option>
        <option value="gold">Gold</option>
      </select>
    <//>
  `
}

export default Elements
