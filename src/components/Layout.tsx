import React from "react";
import Navigation from "./Navigation";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navigation />
      <main className="p-6 ml-64 md:ml-72 lg:ml-80">
        <div className="mx-14">{children}</div>
      </main>
    </div>
  );
};

export default Layout;
