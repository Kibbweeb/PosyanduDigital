import { createContext, useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'

export const ChildContext = createContext(null)

export function ChildProvider({ children }) {
  const { user } = useAuth()
  const [childList, setChildList] = useState([])
  const [loading, setLoading] = useState(true)

  const storageKey = user ? `children_${user.name}` : null

  useEffect(() => {
    async function load() {
      if (!user || user.role !== 'user') {
        setChildList([])
        setLoading(false)
        return
      }
      setLoading(true)
      // nanti diganti: const res = await userService.getChildren()
      const saved = localStorage.getItem(storageKey)
      setChildList(saved ? JSON.parse(saved) : [])
      setLoading(false)
    }
    load()
  }, [user, storageKey])

  const addChild = async (data) => {
    // nanti diganti: await userService.addChild(data)
    const newChild = { id: Date.now(), ...data }
    const updated = [...childList, newChild]
    setChildList(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
    return newChild
  }

  return (
    <ChildContext.Provider value={{ childList, addChild, loading }}>
      {children}
    </ChildContext.Provider>
  )
}