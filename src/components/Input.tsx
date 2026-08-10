interface InputProps {
  value: string;
  type: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function Input({ value, type, onChange, placeholder }: InputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <input
      className="input"
      type={type}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
    />
  );
}

export default Input;
