import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import DailyVisitorTable from "../../components/tables/BasicTables/DailyVisitorTable";
import DailyVisitorMetrics from "../../components/ecommerce/DailyVisitorMetrics";
import Button from "../../components/ui/button/Button";
import { Barcode, Download, Plus, Search, User2 } from "lucide-react";
import MembershipTable from "../../components/tables/BasicTables/MembershipTable";

export default function MembershipPage() {
  return (
    <>
      <PageMeta
        title="React.js Basic Tables Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Basic Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Membership
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          0 membership terdaftar
        </p>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Cari Membership
        </label>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <User2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

            <input
              autoFocus
              type="text"
              placeholder="Contoh: Saipul"
              className="w-full rounded-xl border border-gray-300 bg-white py-4 pl-12 pr-4 text-sm font-semibold text-gray-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
          </div>

          <Button
            size="sm"
            variant="primary"
            startIcon={<Search className="size-5" />}
            className="bg-orange-500 hover:bg-orange-600 px-6 text-sm"
          >
            Cari
          </Button>
          <Button
            size="sm"
            variant="outline"
            startIcon={<Plus className="size-5" />}
            className="px-6 text-sm"
          >
            Daftar Membership
          </Button>

          <Button
            size="sm"
            variant="outline"
            startIcon={<Download className="size-5" />}
            className="px-6 text-sm"
          >
            Export
          </Button>
        </div>
      </div>
      <div className="space-y-6">
        <ComponentCard title="Data Member">
          <MembershipTable />
        </ComponentCard>
      </div>
    </>
  );
}
