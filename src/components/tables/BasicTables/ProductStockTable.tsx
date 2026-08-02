import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";

import Badge from "../../ui/badge/Badge";

interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  price: string;
  stock: number;
  status: string;
}

const tableData: Product[] = [
  {
    id: 1,
    name: "Air Mineral 600ml",
    image: "/images/product/aqua.jfif",
    category: "Minuman",
    price: "Rp 5.000",
    stock: 120,
    status: "Tersedia",
  },
  {
    id: 2,
    name: "Isotonic Drink",
    image: "/images/product/aqua.jfif",
    category: "Minuman",
    price: "Rp 10.000",
    stock: 15,
    status: "Habis",
  },
  {
    id: 3,
    name: "Protein Shake",
    image: "/images/product/aqua.jfif",
    category: "Suplemen",
    price: "Rp 35.000",
    stock: 40,
    status: "Tersedia",
  },
  {
    id: 4,
    name: "Whey Protein 1kg",
    image: "/images/product/aqua.jfif",
    category: "Suplemen",
    price: "Rp 450.000",
    stock: 0,
    status: "Habis",
  },
  {
    id: 5,
    name: "Handuk Gym",
    image: "/images/product/aqua.jfif",
    category: "Aksesoris",
    price: "Rp 25.000",
    stock: 8,
    status: "Tersedia",
  },
];

export default function ProductStockTable() {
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
                Nama Produk
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Kategori
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Harga
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Stok
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Status
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start font-medium text-gray-500 text-theme-xs dark:text-gray-400"
              >
                Aksi
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {tableData.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 overflow-hidden rounded-full">
                      <img
                        width={40}
                        height={40}
                        src={product.image}
                        alt={product.name}
                      />
                    </div>
                    <div>
                      <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {product.name}
                      </span>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {product.category}
                </TableCell>

                <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {product.price}
                </TableCell>

                <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                  {product.stock}
                </TableCell>

                <TableCell className="px-4 py-3">
                  <Badge
                    size="sm"
                    color={
                      product.status === "Tersedia"
                        ? "success"
                        : product.status === "Menipis"
                          ? "warning"
                          : "error"
                    }
                  >
                    {product.status}
                  </Badge>
                </TableCell>

                <TableCell className="px-4 py-3 dark:text-gray-400">
                  ...
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}