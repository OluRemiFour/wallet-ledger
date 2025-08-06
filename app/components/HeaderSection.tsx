import { Grid2x2Icon, Menu, Search } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

interface HeaderSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const HeaderSection: React.FC<HeaderSectionProps> = ({
  searchQuery,
  setSearchQuery,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Menu className="w-5 h-5 text-gray-600 cursor-pointer lg:hidden" />
        </div>

        <div className="flex items-center space-x-6">
          {isSearchOpen ? (
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search transactions..."
                className="pl-10 pr-4 py-2 text-gray-500 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                autoFocus
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          ) : (
            <Search
              className="w-6 h-6 text-gray-600 cursor-pointer"
              onClick={() => setIsSearchOpen(true)}
            />
          )}
          <Grid2x2Icon className="w-6 h-6 text-gray-600 cursor-pointer" />
          <Image
            src={"/profile.svg"}
            alt="users"
            width={30}
            height={30}
            className="w-[40px]"
          />
        </div>
      </div>
    </header>
  );
};

export default HeaderSection;
