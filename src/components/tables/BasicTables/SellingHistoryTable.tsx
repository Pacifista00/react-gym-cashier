import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";

import Badge from "../../ui/badge/Badge";

interface Sale {
  id: number;
  invoice: string;
  date: string;
  cashier: string;
  items: number;
  total: string;
  paymentMethod: string;
  status: string;
}

const tableData: Sale[] = [
  {
    id: 1,
    invoice: "INV-20260801-001",
    date: "01 Agu 2026 08:15",
    cashier: "Adam",
    items: 3,
    total: "Rp 65.000",
    paymentMethod: "QRIS",
    status: "Selesai",
  },
  {
    id: 2,
    invoice: "INV-20260801-002",
    date: "01 Agu 2026 09:42",
    cashier: "Budi",
    items: 1,
    total: "Rp 12.000",
    paymentMethod: "Tunai",
    status: "Selesai",
  },
  {
    id: 3,
    invoice: "INV-20260801-003",
    date: "01 Agu 2026 10:10",
    cashier: "Adam",
    items: 5,
    total: "Rp 185.000",
    paymentMethod: "Debit",
    status: "Selesai",
  },
  {
    id: 4,
    invoice: "INV-20260801-004",
    date: "01 Agu 2026 11:28",
    cashier: "Siti",
    items: 2,
    total: "Rp 48.000",
    paymentMethod: "QRIS",
    status: "Refund",
  },
  {
    id: 5,
    invoice: "INV-20260801-005",
    date: "01 Agu 2026 13:05",
    cashier: "Adam",
    items: 4,
    total: "Rp 97.000",
    paymentMethod: "Tunai",
    status: "Selesai",
  },
  {
    id: 6,
    invoice: "INV-20260801-006",
    date: "01 Agu 2026 14:33",
    cashier: "Budi",
    items: 7,
    total: "Rp 320.000",
    paymentMethod: "QRIS",
    status: "Selesai",
  },
  {
    id: 7,
    invoice: "INV-20260801-007",
    date: "01 Agu 2026 15:47",
    cashier: "Adam",
    items: 2,
    total: "Rp 38.000",
    paymentMethod: "Transfer",
    status: "Pending",
  },
  {
    id: 8,
    invoice: "INV-20260801-008",
    date: "01 Agu 2026 16:22",
    cashier: "Siti",
    items: 6,
    total: "Rp 245.000",
    paymentMethod: "QRIS",
    status: "Selesai",
  },
];

export default function SellingHistoryTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                No Transaksi
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Tanggal
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Kasir
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Jumlah Item
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Total
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Pembayaran
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {tableData.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell className="px-5 py-4">
                  <span className=" text-gray-800 dark:text-white/90">
                    {sale.invoice}
                  </span>
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                  {sale.date}
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-800 text-theme-sm dark:text-white/90">
                  {sale.cashier}
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                  {sale.items} Item
                </TableCell>

                <TableCell className="px-4 py-4 font-semibold text-green-600 text-theme-sm">
                  {sale.total}
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                  {sale.paymentMethod}
                </TableCell>

                <TableCell className="px-4 py-4">
                  <Badge
                    size="sm"
                    color={
                      sale.status === "Selesai"
                        ? "success"
                        : sale.status === "Pending"
                          ? "warning"
                          : "error"
                    }
                  >
                    {sale.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}