import { useChildren } from '../../hooks/useChildren'
import Input from '../common/Input'

export default function ChildSelector() {
  const { childList, selectedChild, selectChild } = useChildren()

  if (childList.length < 2) return null

  return (
    <div className="w-full sm:w-64">
      <Input
        as="select"
        aria-label="Pilih anak"
        value={selectedChild?.id ?? ''}
        onChange={(e) => selectChild(Number(e.target.value))}
      >
        {childList.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </Input>
    </div>
  )
}