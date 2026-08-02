import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

// Define the TypeScript interface for the table rows
interface Product {
  id: number; // Unique identifier for each product
  name: string; // Product name
  date: string; // Number of date (e.g., "1 Variant", "2 date")
  gender: string; // gender of the product
  memberId: string; // memberId of the product (as a string with currency symbol)
  // status: string; // Status of the product
  visit: number;
  status: "Delivered" | "Pending" | "Canceled"; // Status of the product
}

// Define the table data using the interface
const tableData: Product[] = [
  {
    id: 1,
    name: "Muhammad Saipul",
    date: "21 Mei 2026",
    gender: "Pria",
    memberId: "MBR-004",
    status: "Delivered",
    visit: 78,
  },
  {
    id: 2,
    name: "Muhammad Saipul",
    date: "21 Mei 2026",
    gender: "Pria",
    memberId: "MBR-004",
    status: "Pending",
    visit: 78,
  },
  {
    id: 3,
    name: "Muhammad Saipul",
    date: "21 Mei 2026",
    gender: "Pria",
    memberId: "MBR-004",
    status: "Delivered",
    visit: 78,
  },
  {
    id: 4,
    name: "Muhammad Saipul",
    date: "21 Mei 2026",
    gender: "Pria",
    memberId: "MBR-004",
    status: "Canceled",
    visit: 78,
  },
  {
    id: 5,
    name: "Muhammad Saipul",
    date: "21 Mei 2026",
    gender: "Pria",
    memberId: "MBR-004",
    status: "Delivered",
    visit: 78,
  },
];

export default function TopMember() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6">
      <div className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Member Teratas
          </h3>
        </div>

        
      </div>
      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Table Header */}
          <TableHeader className="border-gray-100 dark:border-gray-800 border-y">
            <TableRow>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Nama
              </TableCell>
              {/* <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                ID Member
              </TableCell> */}
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Jenis Kelamin
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Waktu Daftar
              </TableCell>
              <TableCell
                isHeader
                className="py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Jumlah Kunjungan
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}

          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {tableData.map((product) => (
              <TableRow key={product.id} className="">
                <TableCell className="py-3">
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {product.name}
                      </p>
                      <span className="text-gray-500 text-theme-xs dark:text-gray-400">
                        {product.memberId}
                      </span>
                    </div>
                  </div>
                </TableCell>
                {/* <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {product.price}
                </TableCell> */}
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {product.gender}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {product.date}
                </TableCell>
                <TableCell className="py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {product.visit}
                </TableCell>
               
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
