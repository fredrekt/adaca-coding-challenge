interface AlertProps {
  message: string;
  type: "success" | "error";
  subMessage?: string;
  className?: string;
}

const Alert = ({ message, type, subMessage, className }: AlertProps) => {
  const baseClasses = "p-4 rounded border";
  let typeClasses = "";

  if (type === "success") {
    typeClasses = "bg-green-100 text-green-700 border-green-400";
  } else if (type === "error") {
    typeClasses = "bg-red-100 text-red-700 border-red-400";
  }

  if (className) {
    typeClasses = `${typeClasses} ${className}`;
  }

  return (
    <div className={`${baseClasses} ${typeClasses}`} role="alert">
      <p className="text-lg font-bold">{message}</p>
      {subMessage && <p className="text-sm text-gray-600">{subMessage}</p>}
    </div>
  );
};

export default Alert;
