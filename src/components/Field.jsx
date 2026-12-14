// Label + control + accessible error. Spread RHF's register() straight into it.
export default function Field({ label, error, as: Tag = "input", children, ref, ...props }) {
  const id = props.name;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        ref={ref}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        {children}
      </Tag>
      {error && (
        <p id={`${id}-error`} className="error" role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
}
