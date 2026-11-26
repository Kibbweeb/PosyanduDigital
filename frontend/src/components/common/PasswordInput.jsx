import { forwardRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Input from './Input'

const PasswordInput = forwardRef(function PasswordInput(props, ref) {
  const [show, setShow] = useState(false)

  return (
    <div className="relative">
      <Input ref={ref} type={show ? 'text' : 'password'} {...props} />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
        className={`absolute right-3 text-text-muted hover:text-text ${props.label ? 'top-[34px]' : 'top-2.5'}`}
      >
        {show ? <Eye size={18} /> : <EyeOff size={18} />}
      </button>
    </div>
  )
})

export default PasswordInput