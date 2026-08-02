import { useState } from "react";
import Barcode from "react-barcode";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";

export default function PrintBarcodePage() {
    const products = [
        { id: 1, name: "Air Mineral 600ml", barcode: "899100100001" },
        { id: 2, name: "Isotonik 500ml", barcode: "899100100002" },
        { id: 3, name: "Protein Shake", barcode: "899100100003" },
        { id: 4, name: "Handuk Gym", barcode: "899100100004" },
    ];

    const [selectedProduct, setSelectedProduct] = useState(products[0]);
    const [qty, setQty] = useState(1);

    const handlePrint = () => {
        window.print();
    };

    // Handler untuk ganti produk
    const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const productId = parseInt(e.target.value);
        const foundProduct = products.find((p) => p.id === productId);

        // Jika ditemukan, baru update state. 
        // Jika tidak (undefined), kita berikan fallback atau biarkan state tetap yang lama
        if (foundProduct) {
            setSelectedProduct(foundProduct);
        }
    };

    // Handler untuk ganti jumlah
    const handleQtyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value);
        setQty(isNaN(value) || value < 1 ? 1 : value);
    };

    return (
        <>
            <PageMeta title="Cetak Barcode Barang" description="Halaman cetak barcode barang" />
            <PageBreadcrumb pageTitle="Cetak Barcode Barang" />

            <div className="space-y-6">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                    <h3 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white">
                        Pengaturan Cetak Barcode
                    </h3>

                    <div className="grid gap-5 lg:grid-cols-3">
                        {/* Pilih Barang */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Pilih Barang
                            </label>
                            <select
                                value={selectedProduct.id}
                                onChange={handleProductChange} // DITAMBAHKAN
                                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:text-white"
                            >
                                {products.map((product) => (
                                    <option
                                        key={product.id}
                                        value={product.id}
                                        className="text-black"
                                    >
                                        {product.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Jumlah */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Jumlah Label
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={qty}
                                onChange={handleQtyChange} // DITAMBAHKAN
                                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:text-white"
                            />
                        </div>

                        {/* Tombol */}
                        <div className="flex items-end gap-3">
                            <button
                                type="button"
                                onClick={handlePrint}
                                className="h-11 rounded-lg bg-orange-500 px-5 text-sm font-medium text-white hover:bg-orange-600"
                            >
                                Cetak Barcode
                            </button>
                        </div>
                    </div>
                </div>

                {/* Preview */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                    <div className="mb-5 flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                            Preview Barcode
                        </h3>
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                            {qty} Label
                        </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {Array.from({ length: Math.max(1, qty) }).map((_, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center rounded-xl border border-dashed border-gray-300 p-4 dark:border-gray-700"
                            >
                                <h4 className="mb-2 text-center text-sm font-semibold text-gray-800 dark:text-white">
                                    {selectedProduct.name}
                                </h4>
                                <Barcode
                                    value={selectedProduct.barcode}
                                    width={1.5}
                                    height={50}
                                    fontSize={12}
                                    displayValue={true}
                                />
                                <p className="mt-2 text-xs text-gray-500">
                                    {selectedProduct.barcode}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}