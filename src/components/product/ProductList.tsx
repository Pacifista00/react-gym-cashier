import { ShoppingCart } from "lucide-react";

interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    image: string;
}

const products: Product[] = [
    { id: 1, name: "Air Mineral 600ml", price: 5000, stock: 24, image: "/images/product/pocari.webp" },
    { id: 2, name: "Isotonic Drink", price: 12000, stock: 15, image: "/images/product/pocari.webp" },
    { id: 3, name: "Protein Shake", price: 35000, stock: 8, image: "/images/product/pocari.webp" },
    { id: 4, name: "Whey Protein Sachet", price: 25000, stock: 12, image: "/images/product/pocari.webp" },
    { id: 5, name: "Creatine 5gr", price: 15000, stock: 20, image: "/images/product/pocari.webp" },
    { id: 6, name: "Gym Towel", price: 30000, stock: 5, image: "/images/product/pocari.webp" },
];

export default function ProductList() {
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(value);

    return (
        <div className="mx-auto ">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-6">
                Produk
            </h3>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-6">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:border-orange-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
                    >
                        {/* Foto Produk */}
                        <div className="relative aspect-square w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-sm font-semibold text-gray-700 backdrop-blur-sm dark:bg-black/50 dark:text-gray-300">
                                Stok: {product.stock}
                            </div>
                        </div>

                        {/* Detail Produk */}
                        <div className="flex flex-1 flex-col p-4">
                            <h3 className="line-clamp-2 text-sm font-medium text-gray-700 dark:text-gray-200 sm:text-base">
                                {product.name}
                            </h3>
                            <p className="mt-1 text-sm font-bold text-orange-600 dark:text-orange-400">
                                {formatCurrency(product.price)}
                            </p>

                            {/* Tombol Aksi */}
                            <button
                                onClick={() => console.log("Added:", product.name)}
                                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-2 px-3 text-sm font-semibold text-white transition-colors duration-300 group-hover:bg-orange-500 active:scale-95 dark:bg-gray-800 dark:group-hover:bg-orange-500"
                            >
                                <ShoppingCart size={16} />
                                Tambah
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}