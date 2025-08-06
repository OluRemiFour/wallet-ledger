import { FileText, Grid, Menu, PieChart, Settings, X } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export const Sidebar: React.FC<{
  activeItem: string;
  setActiveItem: (item: string) => void;
}> = ({ activeItem, setActiveItem }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Grid },
    { id: "transactions", label: "Transactions", icon: FileText },
    { id: "reports", label: "Reports", icon: PieChart },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Mobile header */}
      {isMobile && (
        <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 p-4 z-10 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <button onClick={toggleSidebar} className="text-gray-600">
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
            <Image
              src={"/logo.svg"}
              alt="Logo"
              width={80}
              height={80}
              className="w-fit"
            />
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } 
        fixed md:relative z-20 w-72 bg-white border-r border-gray-200 h-full transition-transform duration-300 ease-in-out`}
      >
        <div className="p-6">
          <div className="flex items-center space-x-4">
            {!isMobile && (
              <div className="w-8 h-8 flex items-center justify-center">
                <Image
                  src={"/menu.svg"}
                  alt="Menu"
                  width={60}
                  height={60}
                  className="w-[40px]"
                />
              </div>
            )}
            <Image
              src={"/logo.svg"}
              alt="Logo"
              width={80}
              height={80}
              className="w-fit"
            />
          </div>
        </div>

        <nav className="px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveItem(item.id);
                  if (isMobile) setIsOpen(false);
                }}
                className={`w-full flex cursor-pointer items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors mb-1 ${
                  activeItem === item.id
                    ? "bg-[#386776]/16 text-[#3A6C7B]"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};
