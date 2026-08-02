import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";

import Badge from "../../ui/badge/Badge";

interface Transaction {
  id: number;
  invoice: string;
  date: string;
  type: string;
  customer: string;
  cashier: string;
  total: string;
  paymentMethod: string;
  status: string;
}

const tableData: Transaction[] = [
  {
    id: 1,
    invoice: "TRX-20260801-001",
    date: "01 Agu 2026 08:15",
    type: "Daftar Member",
    customer: "Andi Pratama",
    cashier: "Adam",
    total: "Rp 300.000",
    paymentMethod: "QRIS",
    status: "Selesai",
  },
  {
    id: 2,
    invoice: "TRX-20260801-002",
    date: "01 Agu 2026 09:10",
    type: "Penjualan Produk",
    customer: "Walk In Customer",
    cashier: "Budi",
    total: "Rp 18.000",
    paymentMethod: "Tunai",
    status: "Selesai",
  },
  {
    id: 3,
    invoice: "TRX-20260801-003",
    date: "01 Agu 2026 10:25",
    type: "Perpanjang Member",
    customer: "Budi Santoso",
    cashier: "Adam",
    total: "Rp 250.000",
    paymentMethod: "Transfer",
    status: "Selesai",
  },
  {
    id: 4,
    invoice: "TRX-20260801-004",
    date: "01 Agu 2026 11:00",
    type: "Personal Trainer",
    customer: "Siti Rahma",
    cashier: "Siti",
    total: "Rp 150.000",
    paymentMethod: "QRIS",
    status: "Selesai",
  },
  {
    id: 5,
    invoice: "TRX-20260801-005",
    date: "01 Agu 2026 12:40",
    type: "Penjualan Produk",
    customer: "Walk In Customer",
    cashier: "Adam",
    total: "Rp 35.000",
    paymentMethod: "Tunai",
    status: "Selesai",
  },
  {
    id: 6,
    invoice: "TRX-20260801-006",
    date: "01 Agu 2026 13:30",
    type: "Upgrade Paket",
    customer: "Rizky Maulana",
    cashier: "Budi",
    total: "Rp 400.000",
    paymentMethod: "Debit",
    status: "Selesai",
  },
  {
    id: 7,
    invoice: "TRX-20260801-007",
    date: "01 Agu 2026 15:10",
    type: "Sewa Loker",
    customer: "Dewi Anggraini",
    cashier: "Adam",
    total: "Rp 50.000",
    paymentMethod: "QRIS",
    status: "Pending",
  },
  {
    id: 8,
    invoice: "TRX-20260801-008",
    date: "01 Agu 2026 16:45",
    type: "Refund Produk",
    customer: "Walk In Customer",
    cashier: "Siti",
    total: "Rp 25.000",
    paymentMethod: "Tunai",
    status: "Refund",
  },
];

export default function TransactionHistoryTable() {
  const getTransactionColor = (type: string) => {
    if (
      type.includes("Member") ||
      type.includes("Perpanjang") ||
      type.includes("Upgrade")
    ) {
      return "primary";
    }

    if (type.includes("Produk")) {
      return "success";
    }

    if (type.includes("Refund")) {
      return "error";
    }

    return "warning";
  };

  const getStatusColor = (status: string) => {
    if (status === "Selesai") return "success";
    if (status === "Pending") return "warning";
    return "error";
  };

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
                Jenis Transaksi
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Pelanggan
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
            {tableData.map((trx) => (
              <TableRow key={trx.id}>
                <TableCell className="px-5 py-4">
                  <span className="font-medium text-gray-800 dark:text-white/90">
                    {trx.invoice}
                  </span>
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                  {trx.date}
                </TableCell>

                <TableCell className="px-4 py-4">
                  <Badge
                    size="sm"
                    color={getTransactionColor(trx.type)}
                  >
                    {trx.type}
                  </Badge>
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-800 text-theme-sm dark:text-white/90">
                  {trx.customer}
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                  {trx.cashier}
                </TableCell>

                <TableCell className="px-4 py-4 font-semibold text-green-600 text-theme-sm">
                  {trx.total}
                </TableCell>

                <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                  {trx.paymentMethod}
                </TableCell>

                <TableCell className="px-4 py-4">
                  <Badge
                    size="sm"
                    color={getStatusColor(trx.status)}
                  >
                    {trx.status}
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