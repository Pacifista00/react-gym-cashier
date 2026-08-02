import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../../components/ecommerce/MonthlySalesChart";
import StatisticsChart from "../../components/ecommerce/StatisticsChart";
import MonthlyTarget from "../../components/ecommerce/MonthlyTarget";
import RecentOrders from "../../components/ecommerce/RecentOrders";
import PageMeta from "../../components/common/PageMeta";
import DashboardMetrics from "../../components/ecommerce/DashboardMetrics";
import CustomerStatistic from "../../components/ecommerce/CustomerStatistic";
import NewestCheckin from "../../components/ecommerce/NewestCheckin";
import TopMember from "../../components/ecommerce/TopMember";
import DashboardShortcut from "../../components/ecommerce/DashboardShortcut";

export default function Dashboard() {
  return (
    <>
      <PageMeta
        title="Fitness GYM"
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6">
          <DashboardMetrics />
          <CustomerStatistic />
          <DashboardShortcut />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <NewestCheckin />
        </div>
        <div className="col-span-12 xl:col-span-7">
          <TopMember />
        </div>
      </div>
    </>
  );
}
