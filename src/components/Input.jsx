const Input = ({  label, id, name, value, onchange, error }) => {
  return (
    <div className="input-container">
      <label htmlFor="title">{label}</label>
      <input
      
        value={value}
        onChange={onchange}
        name={name}
        id={id}
      />
      <p className="error">{error}</p>
    </div>
    
  );
};

export default Input;
