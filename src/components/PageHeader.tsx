import React from "react";

const PageHeader: React.FC<{ title: string; subText?: string }> = ({
  title,
  subText,
}) => {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      {subText && <p className="mt-1 text-base text-gray-600">{subText}</p>}
    </div>
  );
};

export default PageHeader;
