import { SummaryCard } from "../components/SummaryCard";

interface DashboardSummary {
  totalBalance: number;
  totalCredits: number;
  totalDebits: number;
  transactionCount: number;
  balanceChange: number;
  creditsChange: number;
  debitsChange: number;
  transactionChange: number;
}
const SummarySection = () => {
  const dashboardSummary: DashboardSummary = {
    totalBalance: 12345,
    totalCredits: 7890,
    totalDebits: 4455,
    transactionCount: 150,
    balanceChange: 5,
    creditsChange: 3,
    debitsChange: -2,
    transactionChange: 10,
  };

  return (
    <div>
      {" "}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <SummaryCard
            title="Total Balance"
            value={`$${dashboardSummary.totalBalance.toLocaleString()}`}
            change={dashboardSummary.balanceChange}
          />
          <SummaryCard
            title="Total Credits"
            value={`$${dashboardSummary.totalCredits.toLocaleString()}`}
            change={dashboardSummary.creditsChange}
          />
          <SummaryCard
            title="Total Debits"
            value={`$${dashboardSummary.totalDebits.toLocaleString()}`}
            change={dashboardSummary.debitsChange}
          />
          <SummaryCard
            title="Transactions"
            value={dashboardSummary.transactionCount.toString()}
            change={dashboardSummary.transactionChange}
          />
        </div>
      </div>
    </div>
  );
};

export default SummarySection;
