import './FormField.css'

function FormField({ label, error, as: Field = 'input', ...props }) {
  return (
    <label className="form-field">
      {label}
      <Field {...props} />
      {error && <span className="form-field__error">{error}</span>}
    </label>
  )
}

export default FormField
