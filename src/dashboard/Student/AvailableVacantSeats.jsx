import DashboardLayout from "../../layouts/DashboardLayout";

export default function AvailableVacantSeats() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Available Vacant Seats
      </h1>

      <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-700 text-white">
              <th className="p-3">College</th>
              <th className="p-3">Branch</th>
              <th className="p-3">City</th>
              <th className="p-3">Vacant Seats</th>
              <th className="p-3">Apply</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">KKWIEER</td>
              <td className="p-3">Computer Engineering</td>
              <td className="p-3">Nashik</td>
              <td className="p-3">18</td>
              <td className="p-3">
                <button className="bg-green-600 text-white px-4 py-2 rounded">
                  Apply
                </button>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-3">PCCOE</td>
              <td className="p-3">AI & DS</td>
              <td className="p-3">Pune</td>
              <td className="p-3">12</td>
              <td className="p-3">
                <button className="bg-green-600 text-white px-4 py-2 rounded">
                  Apply
                </button>
              </td>
            </tr>

            <tr>
              <td className="p-3">DY Patil</td>
              <td className="p-3">Information Technology</td>
              <td className="p-3">Pune</td>
              <td className="p-3">7</td>
              <td className="p-3">
                <button className="bg-green-600 text-white px-4 py-2 rounded">
                  Apply
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}