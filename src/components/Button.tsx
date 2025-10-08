import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger" | "ghost";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

const Button = ({
  children,
  onClick,
  variant = "primary",
  className,
  disabled = false,
  type = "button",
  prefix,
  suffix,
}: ButtonProps) => {
  const baseClasses =
    "px-4 py-2 rounded font-semibold transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2";
  let variantClasses = "";
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  switch (variant) {
    case "primary":
      variantClasses =
        "bg-primary text-white hover:bg-primary/80 focus:ring-primary";
      break;
    case "secondary":
      variantClasses =
        "bg-secondary text-white hover:bg-secondary/80 focus:ring-secondary";
      break;
    case "danger":
      variantClasses =
        "bg-danger text-white hover:bg-danger/80 focus:ring-danger";
      break;
    case "ghost":
      variantClasses =
        "bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-300 border border-gray-300";
      break;
    default:
      variantClasses =
        "bg-primary text-white hover:bg-primary/80 focus:ring-primary";
      break;
  }

  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${
        className || ""
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      <div className="flex items-center gap-2">
        {prefix && <span className="flex items-center">{prefix}</span>}
        <span>{children}</span>
        {suffix && <span className="flex items-center">{suffix}</span>}
      </div>
    </button>
  );
};

export default Button;
