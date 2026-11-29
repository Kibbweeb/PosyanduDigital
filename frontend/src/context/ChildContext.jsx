import { createContext, useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'

export const ChildContext = createContext(null)

export function ChildProvider({ children }) {
  const { user } = useAuth()
  const [childList, setChildList] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [loading, setLoading] = useState(true)

  const storageKey = user ? `children_${user.name}` : null

  useEffect(() => {
    async function load() {
      if (!user || user.role !== 'user') {
        setChildList([])
        setSelectedId(null)
        setLoading(false)
        return
      }
      setLoading(true)
      // nanti diganti: const res = await userService.getChildren()
      const saved = localStorage.getItem(storageKey)
      const list = saved ? JSON.parse(saved) : []
      setChildList(list)
      setSelectedId(list[0]?.id ?? null)
      setLoading(false)
    }
    load()
  }, [user, storageKey])

  const persist = (list) => {
    setChildList(list)
    localStorage.setItem(storageKey, JSON.stringify(list))
  }

  const addChild = async (data) => {
    // nanti diganti: await userService.addChild(data)
    const newChild = { id: Date.now(), ...data }
    persist([...childList, newChild])
    setSelectedId((prev) => prev ?? newChild.id)
    return newChild
  }

  const updateChild = async (id, data) => {
    // nanti diganti: await userService.updateChild(id, data)
    persist(childList.map((c) => (c.id === id ? { ...c, ...data } : c)))
  }

  const deleteChild = async (id) => {
    // nanti diganti: await userService.deleteChild(id)
    if (childList.length <= 1) {
      throw new Error('Minimal satu anak harus terdaftar di akun.')
    }
    const rest = childList.filter((c) => c.id !== id)
    persist(rest)
    localStorage.removeItem(`growth_${id}`)
    localStorage.removeItem(`milestone_${id}`)
    setSelectedId((prev) => (prev === id ? rest[0]?.id ?? null : prev))
  }

  const selectedChild = childList.find((c) => c.id === selectedId) || childList[0] || null

  return (
    <ChildContext.Provider
      value={{
        childList, addChild, updateChild, deleteChild, loading,
        selectedChild, selectChild: setSelectedId,
      }}
    >
      {children}
    </ChildContext.Provider>
  )
}