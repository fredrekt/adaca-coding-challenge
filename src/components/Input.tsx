import React from "react";

interface InputProps {
  label?: string;
  type?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  id?: string;
  name?: string;
  ref?: React.Ref<HTMLInputElement>;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  maxLength?: number;
  // For react-hook-form compatibility
  [key: string]: unknown;
}

const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  className,
  disabled = false,
  id,
  name,
  ref,
  onBlur,
  onKeyPress,
  maxLength,
  ...rest
}: InputProps) => {
  // Generate a unique ID if not provided, for accessibility with label
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  const baseClasses = `
    block
    w-full
    px-3
    py-2
    border
    border-gray-300
    rounded-md
    shadow-sm
    placeholder-gray-400
    focus:outline-none
    focus:ring-blue-500
    focus:border-blue-500
    sm:text-sm
    ${disabled ? "bg-gray-50 opacity-70 cursor-not-allowed" : "bg-white"}
  `;

  return (
    <div>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onKeyPress={onKeyPress}
        name={name}
        ref={ref}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        className={`${baseClasses} ${className || ""}`}
        {...rest}
      />
    </div>
  );
};

export default Input;
