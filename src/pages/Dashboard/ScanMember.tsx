import {
    ScanLine,
    LogIn,
    LogOut,
    Users,
} from "lucide-react";
import Button from "../../components/ui/button/Button";
import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
import CameraScanner from "../../components/form/form-elements/CameraScanner";

export default function ScanMemberPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                    Scan Member
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                    Check In dan Check Out Member Gym
                </p>
            </div>



            {/* Scanner + Info */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Area Scanner */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
                    <h2 className="mb-4 text-lg font-semibold dark:text-white">
                        Scanner Barcode
                    </h2>

                    <CameraScanner />
                    <div className="mt-6">
                        <input
                            type="text"
                            placeholder="Masukkan ID Member Manual"
                            className="w-full rounded-2xl border border-gray-300 bg-white px-6 py-5 text-center text-xl font-bold text-gray-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                        <Button
                            size="sm"
                            variant="primary"
                            startIcon={<LogIn className="size-5" />}
                            className="bg-orange-500 hover:bg-orange-600 mt-6 w-full text-xl"
                        >
                            Verifikasi Member
                        </Button>
                    </div>


                </div>

                {/* Statistik */}
                <div className="gap-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                            <div className="flex items-center gap-3">
                                <Users className="text-orange-500" />
                                <div>
                                    <p className="text-sm text-gray-500">Di Gym</p>
                                    <h3 className="text-xl font-bold dark:text-white">24</h3>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                            <div className="flex items-center gap-3">
                                <LogIn className="text-orange-500" />
                                <div>
                                    <p className="text-sm text-gray-500">Check In</p>
                                    <h3 className="text-xl font-bold dark:text-white">56</h3>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03]">
                            <div className="flex items-center gap-3">
                                <LogOut className="text-orange-500" />
                                <div>
                                    <p className="text-sm text-gray-500">Check Out</p>
                                    <h3 className="text-xl font-bold dark:text-white">32</h3>
                                </div>
                            </div>
                        </div>

                    </div>
                    {/* Informasi Member */}
                    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">

                        <h2 className="mb-4 text-lg font-semibold dark:text-white">
                            Informasi Member
                        </h2>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-500 text-2xl font-bold text-white">
                                    BS
                                </div>

                                <div>
                                    <h3 className="font-semibold dark:text-white">
                                        Budi Santoso
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        ID: MBR-00125
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500">Paket</p>
                                    <p className="font-medium dark:text-white">
                                        Membership Bulanan
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Status</p>
                                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                                        Aktif
                                    </span>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Expired</p>
                                    <p className="font-medium dark:text-white">
                                        20 Agustus 2026
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Sedang Di Gym
                                    </p>
                                    <p className="font-medium text-green-500">Ya</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-5 grid grid-cols-2 gap-3">
                            <Button
                                size="sm"
                                variant="primary"
                                startIcon={<LogIn className="size-5" />}
                                className="bg-green-500"
                            >
                                Check In
                            </Button>
                            <Button
                                size="sm"
                                variant="primary"
                                startIcon={<LogOut className="size-5" />}
                                className="bg-red-500"
                            >
                                Check Out
                            </Button>
                        </div>
                    </div>
                </div>
            </div>



        </div>
    );
}