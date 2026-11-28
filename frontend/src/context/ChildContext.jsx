import { createContext, useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";

export const ChildContext = createContext(null);

export function ChildProvider({ children }) {
  const { user } = useAuth();
  const [childList, setChildList] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  const storageKey = user ? `children_${user.name}` : null;

  useEffect(() => {
    async function load() {
      if (!user || user.role !== "user") {
        setChildList([]);
        setSelectedId(null);
        setLoading(false);
        return;
      }
      setLoading(true);
      // nanti diganti: const res = await userService.getChildren()
      const saved = localStorage.getItem(storageKey);
      const list = saved ? JSON.parse(saved) : [];
      setChildList(list);
      setSelectedId(list[0]?.id ?? null);
      setLoading(false);
    }
    load();
  }, [user, storageKey]);

  const addChild = async (data) => {
    // nanti diganti: await userService.addChild(data)
    const newChild = { id: Date.now(), ...data };
    const updated = [...childList, newChild];
    setChildList(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setSelectedId((prev) => prev ?? newChild.id);
    return newChild;
  };

  const selectedChild =
    childList.find((c) => c.id === selectedId) || childList[0] || null;

  return (
    <ChildContext.Provider
      value={{
        childList,
        addChild,
        loading,
        selectedChild,
        selectChild: setSelectedId,
      }}
    >
      {children}
    </ChildContext.Provider>
  );
}
