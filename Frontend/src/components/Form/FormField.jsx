// src/components/Form/FormField.jsx
export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  required = false,
  placeholder = '',
  options = [],           
  children,               
  className = '',
  error,
  ...props
}) {
  const baseInputClass = `
    w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-gray-900
    placeholder:text-gray-400 shadow-sm transition duration-200
    focus:outline-none focus:ring-2
    ${
      error
        ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/20'
        : 'border-gray-300 hover:border-gray-400 focus:border-orange-400 focus:ring-orange-400'
    }
  `;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}

      {type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          aria-invalid={error ? true : undefined}
          className={baseInputClass}
          {...props}
        >
          <option value="">Select</option>
          {options.map(opt => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={4}
          aria-invalid={error ? true : undefined}
          className={`${baseInputClass} resize-y`}
          {...props}
        />
      ) : type === 'radio' ? (
        <div className="flex flex-wrap gap-4">{children}</div>
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          aria-invalid={error ? true : undefined}
          className={baseInputClass}
          {...props}
        />
      )}

      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}