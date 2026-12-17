import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";
import ClientSideLink from "../client-side-link";
import AdminNavbar from "@/app/components/AdminNavbar/Index";
import Image from "next/image";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Pinned to the screen: the sidebar and the content scroll inside it, never the page itself
    // (see .admin-shell in globals.css), so the panel can't be scrolled away to show blank space.
    <div className="admin-shell fixed inset-0 flex overflow-hidden bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col h-full overflow-y-auto overscroll-contain">
        <div className="flex-1 px-3 py-4">
          <div className="mb-6 px-4 flex flex-col gap-2 py-2">
            <div className="flex items-center">
              <Image
                src="/assets/logos/logo-primary-full.png"
                alt="Logo"
                width={150}
                height={150}
              />
            </div>
          </div>
          <nav className="space-y-1">
            <AdminNavbar />
          </nav>
        </div>

        {/* Logout Section */}
        <div className="px-3 py-4 border-t border-gray-200">
          <ClientSideLink
            href="/admin/logout"
            name="Logout"
            icon={<ArrowRightOnRectangleIcon className="h-5 w-5" />}
            className="text-red-600 hover:bg-red-50 hover:text-red-700"
          />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 h-full overflow-y-auto overscroll-contain p-8 bg-gray-100">
        {children}
      </main>
    </div>
  );
}
