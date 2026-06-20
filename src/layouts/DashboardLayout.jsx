export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white p-5">
        <h2 className="text-2xl font-bold mb-8">
          CAP Portal
        </h2>

        <ul className="space-y-4">
          <li className="cursor-pointer">Dashboard</li>
          <li className="cursor-pointer">Profile</li>
          <li className="cursor-pointer">Documents</li>
          <li className="cursor-pointer">Choice Filling</li>
          <li className="cursor-pointer">Seat Allotment</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-slate-100">
        {children}
      </main>
    </div>
  );
}