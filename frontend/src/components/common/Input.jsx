import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  { label, error, as = 'input', children, ...props },
  ref
) {
  const Tag = as
  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-text px-2">{label}</label>}
      <Tag
        ref={ref}
        className={`w-full rounded-md border bg-surface px-3 py-2 text-sm text-text outline-none transition
          placeholder:text-text-muted focus:ring-2 focus:ring-primary/30 focus:border-primary ${
          error ? 'border-danger' : 'border-border'
        }`}
        {...props}
      >
        {children}
      </Tag>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  )
})

export default Input;