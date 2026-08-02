import {
  UserPlus,
  ScanLine,
  LogOut,
  Wallet,
} from "lucide-react";

export default function DashboardShortcut() {
  const actions = [
    {
      title: "Daftar Member",
      icon: UserPlus,
      onClick: () => console.log("Daftar Member"),
    },
    {
      title: "Check In",
      icon: ScanLine,
      onClick: () => console.log("Check In"),
    },
    {
      title: "Check Out",
      icon: LogOut,
      onClick: () => console.log("Check Out"),
    },
    {
      title: "Kasir",
      icon: Wallet,
      onClick: () => console.log("Kasir"),
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
        Aksi Cepat
      </h3>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              onClick={action.onClick}
              // Tambahkan 'group', 'active:scale-95', dan 'focus:ring'
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/10 active:scale-95 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 dark:border-gray-800 dark:bg-gray-900 dark:focus:ring-offset-gray-950"
            >
              {/* Perbaikan warna ikon agar terlihat di light & dark mode */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-colors duration-200 group-hover:bg-orange-500 group-hover:text-white dark:bg-gray-800 dark:text-gray-400 dark:group-hover:bg-orange-500 dark:group-hover:text-white">
                <Icon className="h-7 w-7" />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-gray-700 transition-colors duration-200 group-hover:text-orange-600 dark:text-gray-300 dark:group-hover:text-white">
                {action.title}
              </h3>
            </button>
          );
        })}
      </div>
    </div>
  );
}