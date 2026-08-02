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
import PackageList from "../../components/product/PackageList";

export default function PackagePage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                        Paket
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                        12 paket tersedia
                    </p>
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

            <PackageList />



        </div>
    );
}