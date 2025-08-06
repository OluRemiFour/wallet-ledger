import React from "react";

interface Transaction {
  id: string | number;
  date: string;
  remark: string;
  amount: number;
  currency: string;
  type: string;
}

interface TransactionTableProps {
  processedTransactions: Transaction[];
  handleSort: (field: string) => void;
  getSortIcon: (field: string) => React.ReactNode;
  formatCurrency: (amount: number) => string;
}

const TransactionTable: React.FC<TransactionTableProps> = ({
  processedTransactions,
  handleSort,
  getSortIcon,
  formatCurrency,
}) => {
  return (
    <div>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {processedTransactions.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-gray-500">
              No transactions found matching your search.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full w-full text-sm">
              <thead className="border-b border-gray-200">
                <tr>
                  <th
                    className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 text-left font-medium text-gray-900 cursor-pointer hover:bg-gray-50 whitespace-nowrap"
                    onClick={() => handleSort("date")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Date</span>
                      {getSortIcon("date")}
                    </div>
                  </th>
                  <th
                    className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 text-left font-medium text-gray-900 cursor-pointer hover:bg-gray-50 whitespace-nowrap"
                    onClick={() => handleSort("remark")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Remark</span>
                      {getSortIcon("remark")}
                    </div>
                  </th>
                  <th
                    className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 text-left font-medium text-gray-900 cursor-pointer hover:bg-gray-50 whitespace-nowrap"
                    onClick={() => handleSort("amount")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Amount</span>
                      {getSortIcon("amount")}
                    </div>
                  </th>
                  <th
                    className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 text-left font-medium text-gray-900 cursor-pointer hover:bg-gray-50 whitespace-nowrap"
                    onClick={() => handleSort("currency")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Currency</span>
                      {getSortIcon("currency")}
                    </div>
                  </th>
                  <th
                    className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 text-left font-medium text-gray-900 cursor-pointer hover:bg-gray-50 whitespace-nowrap"
                    onClick={() => handleSort("type")}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Type</span>
                      {getSortIcon("type")}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {processedTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap text-gray-900">
                      {transaction.date}
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap font-medium text-gray-900">
                      {transaction.remark}
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap font-medium text-gray-900">
                      {formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap text-gray-900">
                      {transaction.currency}
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            transaction.type === "Credit"
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        ></div>
                        <span className="font-medium text-gray-900">
                          {transaction.type}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {/* Responsive cards for mobile */}
      <div className="sm:hidden mt-4 space-y-4">
        {processedTransactions.length === 0
          ? null
          : processedTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="bg-white rounded-lg border border-gray-200 p-4 flex flex-col space-y-2 shadow-sm"
              >
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Date</span>
                  <span className="text-xs text-gray-500">
                    {transaction.date}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Remark</span>
                  <span className="text-xs text-gray-900">
                    {transaction.remark}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Amount</span>
                  <span className="text-xs text-gray-900">
                    {formatCurrency(transaction.amount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-gray-500">Currency</span>
                  <span className="text-xs text-gray-900">
                    {transaction.currency}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">Type</span>
                  <span className="flex items-center space-x-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        transaction.type === "Credit"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    ></span>
                    <span className="text-xs text-gray-900">
                      {transaction.type}
                    </span>
                  </span>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default TransactionTable;
