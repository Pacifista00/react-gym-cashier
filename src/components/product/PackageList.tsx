import {
    Pencil,
    Trash2,
    Check,
} from "lucide-react";

interface Package {
    id: number;
    name: string;
    price: number;
    duration: string;
    description: string;
    active: boolean;
    benefits: string[];
}
const packages: Package[] = [
    {
        id: 1,
        name: "Harian",
        price: 25000,
        duration: "1 Hari",
        description: "Akses gym selama 1 hari",
        active: true,
        benefits: [
            "Akses area gym",
            "Locker gratis",
        ],
    },
    {
        id: 2,
        name: "Mingguan",
        price: 100000,
        duration: "7 Hari",
        description: "Akses gym selama 1 minggu",
        active: true,
        benefits: [
            "Akses area gym",
            "Locker gratis",
            "Air minum gratis",
        ],
    },
    {
        id: 3,
        name: "Bulanan",
        price: 300000,
        duration: "1 Bulan",
        description: "Akses gym 1 bulan",
        active: true,
        benefits: [
            "Akses area gym",
            "Locker gratis",
            "Air minum gratis",
        ],
    },
    {
        id: 4,
        name: "Triwulan",
        price: 800000,
        duration: "3 Bulan",
        description: "Akses gym 3 bulan (hemat 100rb)",
        active: true,
        benefits: [
            "Akses area gym",
            "Locker gratis",
            "Air minum gratis",
            "1x konsultasi trainer",
        ],
    },
    {
        id: 5,
        name: "Semester",
        price: 1500000,
        duration: "6 Bulan",
        description: "Akses gym 6 bulan (hemat 300rb)",
        active: true,
        benefits: [
            "Akses area gym",
            "Locker gratis",
            "Air minum gratis",
            "3x konsultasi trainer",
            "Handuk gratis",
        ],
    },
    {
        id: 6,
        name: "Tahunan",
        price: 2800000,
        duration: "12 Bulan",
        description: "Akses gym 12 bulan (hemat 800rb)",
        active: true,
        benefits: [
            "Akses area gym",
            "Locker premium",
            "Air minum gratis",
            "Unlimited konsultasi",
            "Handuk gratis",
            "Akses semua kelas",
        ],
    },
    {
        id: 7,
        name: "Kelas Yoga",
        price: 200000,
        duration: "1 Bulan",
        description: "Kelas yoga 4x per bulan",
        active: true,
        benefits: [
            "Kelas yoga",
            "Matras gratis",
        ],
    },
    {
        id: 8,
        name: "Kelas Zumba",
        price: 250000,
        duration: "1 Bulan",
        description: "Kelas zumba setiap minggu",
        active: true,
        benefits: [
            "Kelas zumba",
            "Handuk kecil",
        ],
    },
    {
        id: 9,
        name: "Kelas Muay Thai",
        price: 350000,
        duration: "1 Bulan",
        description: "Latihan Muay Thai 8 sesi",
        active: true,
        benefits: [
            "Pelatih profesional",
            "Sarung tangan latihan",
            "Locker gratis",
        ],
    },
    {
        id: 10,
        name: "Personal Trainer",
        price: 1200000,
        duration: "10 Sesi",
        description: "Program latihan dengan personal trainer",
        active: true,
        benefits: [
            "10 sesi latihan",
            "Program custom",
            "Evaluasi progres",
            "Konsultasi nutrisi",
        ],
    },
    {
        id: 11,
        name: "Couple Membership",
        price: 500000,
        duration: "1 Bulan",
        description: "Membership untuk 2 orang",
        active: true,
        benefits: [
            "2 kartu member",
            "Akses area gym",
            "Locker gratis",
            "Air minum gratis",
        ],
    },
    {
        id: 12,
        name: "VIP Membership",
        price: 5000000,
        duration: "12 Bulan",
        description: "Paket premium dengan fasilitas lengkap",
        active: true,
        benefits: [
            "Akses area gym",
            "Locker VIP",
            "Handuk gratis",
            "Air minum gratis",
            "Unlimited kelas",
            "Unlimited konsultasi trainer",
            "Prioritas reservasi kelas",
        ],
    },
];

export default function PackageList() {
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(value);

    return (
        <div className="mx-auto ">

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {packages.map((pkg) => (
                    <div
                        key={pkg.id}
                        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
                    >
                        {/* Header */}
                        <div className="mb-6 flex items-start justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {pkg.name}
                                </h3>

                                <span className="mt-2 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-500/20 dark:text-green-400">
                                    Aktif
                                </span>
                            </div>

                            <div className="flex gap-2">
                                <button className="rounded-lg border border-orange-500 p-2 text-orange-500 transition hover:bg-orange-500 hover:text-white">
                                    <Pencil size={16} />
                                </button>

                                <button className="rounded-lg border border-red-500 p-2 text-red-500 transition hover:bg-red-500 hover:text-white">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Harga */}
                        <div className="mb-5">
                            <h2 className="text-4xl font-bold text-orange-500">
                                {formatCurrency(pkg.price)}
                            </h2>

                            <p className="text-gray-500 dark:text-gray-400">
                                / {pkg.duration}
                            </p>
                        </div>

                        {/* Deskripsi */}
                        <p className="mb-5 text-gray-600 dark:text-gray-400">
                            {pkg.description}
                        </p>

                        {/* Benefit */}
                        <div className="space-y-3">
                            {pkg.benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3"
                                >
                                    <Check
                                        size={16}
                                        className="text-green-500"
                                    />

                                    <span className="text-sm text-gray-700 dark:text-gray-300">
                                        {benefit}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}