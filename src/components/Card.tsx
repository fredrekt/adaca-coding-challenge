import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  shadow?: "none" | "sm" | "md" | "lg";
  rounded?: "none" | "sm" | "md" | "lg" | "xl";
  border?: boolean;
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  padding = "md",
  shadow = "sm",
  rounded = "lg",
  border = true,
  hover = false,
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  };

  const roundedClasses = {
    none: "",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
  };

  const baseClasses = `
    bg-white
    ${border ? "border border-gray-200" : ""}
    ${roundedClasses[rounded]}
    ${shadowClasses[shadow]}
    ${paddingClasses[padding]}
    ${hover ? "hover:shadow-md transition-shadow duration-200" : ""}
  `;

  return <div className={`${baseClasses} ${className}`}>{children}</div>;
};

export default Card;
