import { useState } from 'preact/hooks'

function useStateWithSetter(setKey, initialState = {}) {
  const [state, setState] = useState(initialState)
  function newSetState(newState) {
    setState({ ...newState, [setKey]: newSetState })
  }
  return [{ ...state, [setKey]: newSetState }, newSetState]
}

export { useStateWithSetter }
