import {
    ScanLine,
    LogIn,
    LogOut,
    Users,
    Barcode,
    Plus
} from "lucide-react";
import Button from "../../components/ui/button/Button";
import ProductList from "../../components/product/ProductList";
import CartFloatingButton from "../../components/product/CartFloatingButton";

export default function CashierPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                    Kasir
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                    Pilih produk dan proses transaksi penjualan.
                </p>
            </div>



            {/* Scanner + Info */}
            <div className="">
                {/* Area Scanner */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-white/[0.03]">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Barcode Barang
                        </label>

                        <div className="flex gap-3">
                            <div className="relative flex-1">
                                <Barcode className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Contoh: 8991002101234"
                                    className="w-full rounded-xl border border-gray-300 bg-white py-4 pl-12 pr-4 text-sm font-semibold text-gray-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                                />
                            </div>

                            <Button
                                size="sm"
                                variant="primary"
                                startIcon={<Plus className="size-5" />}
                                className="bg-orange-500 hover:bg-orange-600 px-6 text-sm"
                            >
                                Tambah
                            </Button>
                        </div>
                    </div>
                </div>


            </div>

            <ProductList />
            <CartFloatingButton />



        </div>
    );
}