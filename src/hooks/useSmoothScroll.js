import { createContext, useContext } from 'react'

const noop = { scrollTo: () => {}, stop: () => {}, start: () => {} }

export const ScrollContext = createContext(noop)

export function useSmoothScroll() {
  return useContext(ScrollContext)
}
