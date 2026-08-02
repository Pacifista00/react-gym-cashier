import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import DailyVisitorTable from "../../components/tables/BasicTables/DailyVisitorTable";
import DailyVisitorMetrics from "../../components/ecommerce/DailyVisitorMetrics";
import Button from "../../components/ui/button/Button";
import { Barcode, Download, Plus, Search, User2 } from "lucide-react";
import ProductStockTable from "../../components/tables/BasicTables/ProductStockTable";
import SellingHistoryTable from "../../components/tables/BasicTables/SellingHistoryTable";
import TransactionHistoryTable from "../../components/tables/BasicTables/TransactionHistoryTable";

export default function TransactionHistoryPage() {
  return (
    <>
      <PageMeta
        title="React.js Basic Tables Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Basic Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Riwayat Transaksi
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Periode: 2026-07-25 s/d 2026-08-01
        </p>
      </div>

      {/* FILTER */}
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">

            {/* Quick Filter */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Periode Cepat
              </label>

              <div className="flex flex-wrap gap-2">
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600 px-6 text-sm" variant="primary">
                  Hari Ini
                </Button>

                <Button size="sm" className="bg-orange-500 hover:bg-orange-600 px-6 text-sm" variant="outline">
                  7 Hari
                </Button>

                <Button size="sm" className="bg-orange-500 hover:bg-orange-600 px-6 text-sm" variant="outline">
                  Bulan Ini
                </Button>
              </div>
            </div>

            {/* Tanggal Mulai */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Dari Tanggal
              </label>

              <input
                type="date"
                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm outline-none focus:border-orange-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white sm:w-[180px]"
              />
            </div>

            {/* Tanggal Akhir */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Sampai Tanggal
              </label>

              <input
                type="date"
                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm outline-none focus:border-orange-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white sm:w-[180px]"
              />
            </div>

            {/* Tombol Terapkan */}
            <Button className="bg-orange-500 hover:bg-orange-600 px-6 text-sm">
              Terapkan
            </Button>
          </div>

          {/* Export */}
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              size="sm"
              variant="primary"
              startIcon={<Download className="size-5" />}
              className="bg-orange-500 hover:bg-orange-600 px-6 text-sm"
            >
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Cari Id Transaksi
        </label>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <User2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

            <input
              autoFocus
              type="text"
              placeholder="Contoh: INV0001"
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

        </div>
      </div>

      <div className="space-y-6">
        <ComponentCard title="Transaksi">
          <TransactionHistoryTable />
        </ComponentCard>
      </div>
    </>
  );
}
