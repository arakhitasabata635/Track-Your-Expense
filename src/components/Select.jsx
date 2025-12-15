const Select = ({
  label,
  id,
  name,
  value,
  onchange,
  error,
  defOption,
  options,
}) => {

  return (
    <div className="input-container">
      <label htmlFor={label}>Category</label>
      <select value={value} onChange={onchange} name={name} id={id}>
        {defOption && (
          <option value="" hidden>
            {defOption}
          </option>
        )}
        {options.map((option, i) => (
          <option key={i} value={option}>
            {option}
          </option>
        ))}
      </select>
      <p className="error">{error}</p>
    </div>
  );
};

export default Select;
