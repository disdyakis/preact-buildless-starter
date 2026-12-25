const border = function () {
  return `
		border-radius: 0px;
		border: 1px solid ${this.primary};
	`
}

const padding = ({ theme }) => `
	padding: 32px;
`

const common = { border, padding }

export { common }
