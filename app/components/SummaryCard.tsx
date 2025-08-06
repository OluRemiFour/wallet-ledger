import { MoreHorizontal } from "lucide-react";

export const SummaryCard: React.FC<{
  title: string;
  value: string;
  change: number;
}> = ({ title, value, change }) => {
  const isPositive = change > 0;

  return (
    <div className="bg-[#34616F]/9 rounded-xl p-4 sm:p-6 border border-gray-100 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-[17px] font-bold text-gray-600">{title}</h3>
        <MoreHorizontal className="w-4 h-4 text-gray-400 font-semibold" />
      </div>
      <div>
        <p className="text-[32px] sm:text-2xl font-bold text-gray-900 mb-1">
          {value}
        </p>
        <p
          className={`text-xs sm:text-sm ${
            isPositive ? "text-green-600" : "text-red-600"
          }`}
        >
          {isPositive ? "+" : ""}
          {change}%
        </p>
      </div>
    </div>
  );
};
