
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-gray-100 dark:bg-gray-900">
      <aside className="w-64 bg-white dark:bg-gray-800 p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">Menu</h2>
        <nav className="space-y-4">
          <Link href="/dashboard" className="block text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Dashboard</Link>
          <Link href="/dashboard/items" className="block text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Items</Link>
          <Link href="/dashboard/categories" className="block text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Categorias</Link>
          <Link href="/dashboard/loans" className="block text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Prestamos</Link>
          <Link href="/dashboard/users" className="block text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Usuarios</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  );
}
