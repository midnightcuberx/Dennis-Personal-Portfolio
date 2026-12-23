import React from 'react'

interface FormFieldProps {
  id: string
  label: string
  type?: 'text' | 'email' | 'textarea'
  placeholder?: string
}

const inputClasses =
  'w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-starlight/40 outline-none transition focus:border-thread/70 focus:ring-2 focus:ring-thread/40 focus:bg-white/10'

/** Labelled, required input or textarea in the glass style. */
const FormField: React.FC<FormFieldProps> = ({ id, label, type = 'text', placeholder }) => (
  <div>
    <label htmlFor={id} className="block mb-2 text-xs tracking-[0.25em] uppercase text-starlight/70">
      {label}
    </label>
    {type === 'textarea' ? (
      <textarea id={id} name={id} required rows={5} placeholder={placeholder} className={inputClasses} />
    ) : (
      <input id={id} name={id} type={type} required placeholder={placeholder} className={inputClasses} />
    )}
  </div>
)

export default FormField
