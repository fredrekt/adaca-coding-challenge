import React from "react";

interface PageHeaderProps {
  title: string;
  subText?: string;
  cta?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subText, cta }) => {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subText && <p className="mt-1 text-base text-gray-600">{subText}</p>}
      </div>
      {cta && <div className="shrink-0">{cta}</div>}
    </div>
  );
};

export default PageHeader;
