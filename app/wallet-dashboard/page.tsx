"use client";
import { ArrowDown, ArrowUp, ChevronDown } from "lucide-react";
import React, { useMemo, useState } from "react";
import HeaderSection from "../components/HeaderSection";
import PageHeader from "../components/PageHeader";
import { Sidebar } from "../components/Sidebar";
import SummarySection from "../components/SummarySection";
import TransactionTable from "../components/TransactionTable";

interface Transaction {
  id: string;
  date: string;
  remark: string;
  amount: number;
  currency: string;
  type: "Credit" | "Debit";
}

type SortDirection = "asc" | "desc" | null;
type SortField = "date" | "remark" | "amount" | "currency" | "type" | null;

const sampleTransactions: Transaction[] = [
  {
    id: "1",
    date: "2023-10-01",
    remark: "Salary",
    amount: 3000,
    currency: "USD",
    type: "Credit",
  },
  {
    id: "2",
    date: "2023-10-02",
    remark: "Groceries",
    amount: -150,
    currency: "USD",
    type: "Debit",
  },
  {
    id: "3",
    date: "2023-10-03",
    remark: "Gym Membership",
    amount: -50,
    currency: "USD",
    type: "Debit",
  },
  {
    id: "4",
    date: "2023-10-04",
    remark: "Dinner",
    amount: -40,
    currency: "USD",
    type: "Debit",
  },
  {
    id: "5",
    date: "2023-10-05",
    remark: "Movie Tickets",
    amount: -30,
    currency: "USD",
    type: "Debit",
  },
  {
    id: "6",
    date: "2023-10-06",
    remark: "Rent",
    amount: -1200,
    currency: "USD",
    type: "Debit",
  },
  {
    id: "7",
    date: "2023-10-07",
    remark: "Utilities",
    amount: -100,
    currency: "USD",
    type: "Debit",
  },
  {
    id: "8",
    date: "2023-10-08",
    remark: "Car Payment",
    amount: -400,
    currency: "USD",
    type: "Debit",
  },
  {
    id: "9",
    date: "2023-10-09",
    remark: "Insurance",
    amount: -200,
    currency: "USD",
    type: "Debit",
  },
];

const Avatar: React.FC<{ name: string; size?: "sm" | "md" | "lg" }> = ({
  name,
  size = "md",
}) => {
  const sizeClasses = {
    sm: "w-6 h-6 text-xs",
    md: "w-8 h-8 text-sm",
    lg: "w-10 h-10 text-base",
  };

  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <div
      className={`${sizeClasses[size]} rounded-full ${colors[colorIndex]} flex items-center justify-center text-white font-medium`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

const WalletLedgerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "transactions">(
    "transactions"
  );
  const [activeSidebarItem, setActiveSidebarItem] = useState("transactions");
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading] = useState(false);

  // filtered transactions
  const processedTransactions = useMemo(() => {
    let filtered = sampleTransactions.filter(
      (transaction) =>
        transaction.remark.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.amount.toString().includes(searchQuery) ||
        transaction.date.includes(searchQuery) ||
        transaction.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.currency.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortField && sortDirection) {
      filtered.sort((a, b) => {
        let aVal: string | number;
        let bVal: string | number;

        switch (sortField) {
          case "date":
            aVal = new Date(a.date).getTime();
            bVal = new Date(b.date).getTime();
            break;
          case "amount":
            aVal = a.amount;
            bVal = b.amount;
            break;
          case "remark":
            aVal = a.remark.toLowerCase();
            bVal = b.remark.toLowerCase();
            break;
          case "type":
            aVal = a.type.toLowerCase();
            bVal = b.type.toLowerCase();
            break;
          case "currency":
            aVal = a.currency.toLowerCase();
            bVal = b.currency.toLowerCase();
            break;
          default:
            return 0;
        }

        if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
        if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [sampleTransactions, sortField, sortDirection, searchQuery]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else if (sortDirection === "desc") {
        setSortField(null);
        setSortDirection(null);
      } else {
        setSortDirection("asc");
      }
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field)
      return <ChevronDown className="w-4 h-4 text-gray-400" />;
    if (sortDirection === "asc")
      return <ArrowUp className="w-4 h-4 text-gray-600" />;
    if (sortDirection === "desc")
      return <ArrowDown className="w-4 h-4 text-gray-600" />;
    return <ChevronDown className="w-4 h-4 text-gray-400" />;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(Math.abs(amount));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4B8B9F]"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        activeItem={activeSidebarItem}
        setActiveItem={setActiveSidebarItem}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <HeaderSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {/* Page Header */}
            <PageHeader activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Summary Section */}
            <SummarySection />

            {/* Transaction Table */}
            <div className="overflow-x-auto">
              <TransactionTable
                processedTransactions={processedTransactions}
                getSortIcon={(field: string) => getSortIcon(field as SortField)}
                handleSort={(field: string) => handleSort(field as SortField)}
                formatCurrency={formatCurrency}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default WalletLedgerDashboard;
