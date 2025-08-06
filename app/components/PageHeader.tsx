import { ChevronDown, MoreHorizontal } from "lucide-react";
import Image from "next/image";

interface TabProps {
  activeTab: string;
  setActiveTab: (tab: "overview" | "transactions") => void;
}

const PageHeader = ({ activeTab, setActiveTab }: TabProps) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6 md:gap-0 gap-4">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            Wallet Ledger
          </h1>
          <ChevronDown className="w-5 h-5 text-gray-400" />
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Active
          </span>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          <button className="bg-[#4B8B9F] text-white md:px-4 px-2 md:py-2 py-1 rounded-lg text-sm font-medium hover:bg-[#4B8B9F]/70 cursor-pointer transition-colors">
            Share
          </button>
          <div className="rounded-xl bg-[#FCFDFD] border py-2 md:px-4 px-2 cursor-pointer">
            <MoreHorizontal className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* User Avatar */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="">
          <Image
            src={"/userPictures.svg"}
            alt="users"
            width={30}
            height={30}
            className="w-28"
          />
        </div>
        <span className="text-sm text-gray-600">
          Ava, Liam, Noah +12 others
        </span>
      </div>

      <div className="flex space-x-8 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("overview")}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "overview"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab("transactions")}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "transactions"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Transactions
        </button>
      </div>
    </div>
  );
};

export default PageHeader;
