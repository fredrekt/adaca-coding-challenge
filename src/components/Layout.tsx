import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return <div className="bg-gray-200 w-full h-screen p-4">{children}</div>;
};

export default Layout;
