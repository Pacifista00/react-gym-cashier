import { useState } from "react";
import {
    Upload,
    User,
    Building2,
    Mail,
    Phone,
    MapPin,
    CreditCard,
} from "lucide-react";
import QRCode from "react-qr-code";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";

export default function VisitorPage() {
    const [logo, setLogo] = useState(null);
    const [background, setBackground] = useState(
        "/images/cards/cardbg.jpg"
    );

    return (
        <>
            <PageMeta
                title="Kartu Member"
                description="Cetak kartu member gym"
            />

            <PageBreadcrumb pageTitle="Kartu Member" />

            <div className="grid gap-6 xl:grid-cols-2">
                {/* FORM */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                    <h3 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white">
                        Pengaturan Kartu
                    </h3>

                    <div className="space-y-5 text-white">
                        {/* Logo */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Logo Gym
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                className="block w-full text-sm
                file:mr-4
                file:rounded-lg
                file:border-0
                file:bg-orange-500
                file:px-4
                file:py-2
                file:text-white
                hover:file:bg-orange-600"
                            />
                        </div>

                        {/* Background */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Background Kartu
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setBackground(URL.createObjectURL(file));
                                    }
                                }}
                                className="block w-full text-sm
                file:mr-4
                file:rounded-lg
                file:border-0
                file:bg-orange-500
                file:px-4
                file:py-2
                file:text-white
                hover:file:bg-orange-600"
                            />
                        </div>

                        {/* Nama Gym */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Nama Gym
                            </label>

                            <div className="relative">
                                <Building2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="text"
                                    defaultValue="Fitness Center"
                                    className="h-11 w-full rounded-lg border border-gray-300 pl-12 pr-4 dark:border-gray-700 dark:bg-gray-800"
                                />
                            </div>
                        </div>

                        {/* Alamat */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Alamat
                            </label>

                            <div className="relative">
                                <MapPin className="absolute left-4 top-4 h-5 w-5 text-gray-400" />

                                <textarea
                                    rows={3}
                                    defaultValue="Jl. Ahmad Yani No. 123"
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-12 pr-4 dark:border-gray-700 dark:bg-gray-800"
                                />
                            </div>
                        </div>

                        {/* Telepon */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Telepon
                            </label>

                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="text"
                                    defaultValue="081234567890"
                                    className="h-11 w-full rounded-lg border border-gray-300 pl-12 pr-4 dark:border-gray-700 dark:bg-gray-800"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Email
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="email"
                                    defaultValue="info@fitnesscenter.com"
                                    className="h-11 w-full rounded-lg border border-gray-300 pl-12 pr-4 dark:border-gray-700 dark:bg-gray-800"
                                />
                            </div>
                        </div>

                        {/* Member */}
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Pilih Member
                            </label>

                            <div className="relative">
                                <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <select className="h-11 w-full rounded-lg border border-gray-300 pl-12 pr-4 dark:border-gray-700 dark:bg-gray-800">
                                    <option>Muhammad Saipul</option>
                                    <option>Rizky Saputra</option>
                                    <option>Siti Aisyah</option>
                                </select>
                            </div>
                        </div>

                        <button className="w-full rounded-xl bg-orange-500 py-3 font-medium text-white transition hover:bg-orange-600">
                            Cetak Kartu
                        </button>
                    </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                    <h3 className="mb-6 text-lg font-semibold text-gray-800 dark:text-white">
                        Preview Kartu
                    </h3>

                    <div className="grid grid-cols-1 gap-8">
                        {/* DEPAN */}
                        <div>
                            <p className="mb-3 text-sm font-medium text-gray-500">Sisi Depan</p>
                            <div className="flex justify-center">
                                {/* Menggunakan w-full dan max-w agar responsif */}
                                <div
                                    className="relative w-full max-w-[320px] aspect-[1.586] overflow-hidden rounded-xl shadow-2xl border border-gray-200"
                                    style={{
                                        backgroundImage: `url(${background})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                                >
                                    <div className="absolute inset-0 bg-black/40" />
                                    <div className="relative z-10 flex h-full flex-col p-4 text-white">
                                        {/* Header */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                {logo ? (
                                                    <img src={logo} alt="Logo" className="h-10 w-10 rounded-lg bg-white object-contain p-1" />
                                                ) : (
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
                                                        <Upload size={18} />
                                                    </div>
                                                )}
                                                <div>
                                                    <h4 className="text-sm font-bold leading-tight">Fitness Center</h4>
                                                    <p className="text-[9px] uppercase tracking-wider opacity-80">Premium Membership</p>
                                                </div>
                                            </div>
                                            <CreditCard size={20} className="opacity-80" />
                                        </div>

                                        {/* Member Info */}
                                        <div className="mt-auto">
                                            <p className="text-[10px] uppercase tracking-widest opacity-70">Member Name</p>
                                            <h3 className="text-lg font-bold leading-tight truncate">Muhammad Saipul</h3>

                                            <div className="flex justify-between mt-3 text-[10px]">
                                                <div>
                                                    <p className="opacity-70">ID</p>
                                                    <p className="font-mono font-semibold">GYM000001</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="opacity-70">Expires</p>
                                                    <p className="font-semibold">31 Dec 2026</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* BELAKANG */}
                        <div>
                            <p className="mb-3 text-sm font-medium text-gray-500">Sisi Belakang</p>
                            <div className="flex justify-center">
                                <div
                                    className="relative w-full max-w-[320px] aspect-[1.586] overflow-hidden rounded-xl shadow-2xl border border-gray-200 flex flex-col items-center justify-center p-4"
                                    style={{
                                        backgroundImage: `url(${background})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}
                                >
                                    <div className="absolute inset-0 bg-black/50" />
                                    <div className="relative z-10 text-white flex flex-col items-center w-full">
                                        <div className="rounded-lg bg-white p-1.5 shadow-sm">
                                            <QRCode value="GYM000001" size={80} />
                                        </div>

                                        <h4 className="mt-2 text-xs font-bold tracking-widest">GYM000001</h4>

                                        <div className="mt-3 w-full border-t border-white/20 pt-2 text-center space-y-0.5">
                                            <p className="text-[9px] font-semibold">Jl. Ahmad Yani No. 123</p>
                                            <p className="text-[9px] opacity-80">081234567890 | info@fitness.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}