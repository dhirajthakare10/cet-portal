import DashboardLayout from "../../layouts/DashboardLayout";

export default function MyApplications() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        My Applications
      </h1>

      <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-700 text-white">
              <th className="p-3">College</th>
              <th className="p-3">Branch</th>
              <th className="p-3">Applied Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">KKWIEER Nashik</td>
              <td className="p-3">Computer Engineering</td>
              <td className="p-3">20 June 2026</td>
              <td className="p-3">
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded">
                  Under Review
                </span>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-3">PCCOE Pune</td>
              <td className="p-3">AI & DS</td>
              <td className="p-3">20 June 2026</td>
              <td className="p-3">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded">
                  Applied
                </span>
              </td>
            </tr>

            <tr>
              <td className="p-3">DY Patil Pune</td>
              <td className="p-3">Information Technology</td>
              <td className="p-3">19 June 2026</td>
              <td className="p-3">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
                  Selected
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}