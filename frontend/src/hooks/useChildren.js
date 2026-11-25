import { useContext } from 'react'
import { ChildContext } from '../context/ChildContext'

export function useChildren() {
  return useContext(ChildContext)
}