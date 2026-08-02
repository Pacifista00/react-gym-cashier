import { useState } from "react";
import { ShoppingCart, X, Trash2 } from "lucide-react";

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

const DUMMY_CART_ITEMS: CartItem[] = [
    { id: 1, name: "Air Mineral 600ml", price: 5000, quantity: 2 },
    { id: 3, name: "Protein Shake", price: 35000, quantity: 1 },
    { id: 6, name: "Gym Towel", price: 30000, quantity: 1 },
];

export default function CartFloatingButton() {
    const [isOpen, setIsOpen] = useState(false);
    const items = DUMMY_CART_ITEMS;
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(value);

    return (
        <>
            {/* Tombol Floating - Dibuat lebih ramping */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-orange-600 px-5 py-3.5 text-white shadow-lg transition-all hover:scale-105 hover:bg-orange-700 active:scale-95 shadow-orange-500/20"
            >
                <ShoppingCart size={20} />
                <span className="font-semibold text-sm">Keranjang ({items.length})</span>
            </button>

            {/* Modal / Overlay */}
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center p-4 sm:p-0">
                    {/* Backdrop blur lebih lembut */}
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl dark:bg-gray-900 border border-gray-100 dark:border-gray-800 animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Ringkasan Pesanan</h2>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1.5 hover:bg-gray-100 rounded-full dark:hover:bg-gray-800 transition-colors dark:text-gray-400"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* List Produk */}
                        <div className="max-h-[50vh] overflow-y-auto space-y-4 pr-1 custom-scrollbar">
                            {items.length === 0 ? (
                                <p className="text-center text-sm text-gray-500 py-10">Keranjang masih kosong nih.</p>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <p className="font-medium text-sm text-gray-800 dark:text-gray-200 leading-tight">{item.name}</p>
                                            <p className="text-xs text-gray-400 mt-0.5">{item.quantity} x {formatCurrency(item.price)}</p>
                                        </div>
                                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                            {formatCurrency(item.price * item.quantity)}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer Total */}
                        {items.length > 0 && (
                            <div className="mt-6 border-t border-gray-100 dark:border-gray-800 pt-5">
                                <div className="flex justify-between items-center mb-5">
                                    <span className="text-sm text-gray-500">Total Pembayaran</span>
                                    <span className="text-lg font-bold text-orange-600">{formatCurrency(total)}</span>
                                </div>
                                <button className="w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition-all active:scale-[0.98]">
                                    Checkout Sekarang
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}