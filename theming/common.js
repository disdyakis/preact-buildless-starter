const border = function () {
  return `
    border-radius: 0px;
    border: 1px solid ${this.foreground.primary};
  `
}

const padding = ({ theme }) => `
  padding: 2rem;
`

const disabled = function () {
  return `
      cursor: default;
      background-color: ${this.background.disabled};
      color: ${this.foreground.disabled};
    `
}

const button = function () {
  return `
  background-color: ${this.accent.primary};
  border: 1px solid ${this.background.tertiary};
  border-radius: 4px;
  color: ${this.background.primary};
  height: 26px;
  font-weight: 400;
  line-height: 0;
  padding: 0.25rem 0.5rem;
  transition: 100ms background-color;
  font-size: 0.833rem;
  font-weight: 700;

  &:active {
    background-color: ${this.accent.tertiary};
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
}

const common = { border, disabled, button, padding }

export { common }
