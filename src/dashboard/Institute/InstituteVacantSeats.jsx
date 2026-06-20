import DashboardLayout from "../../layouts/DashboardLayout";

export default function InstituteVacantSeats() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Vacant Seats Management
      </h1>

      <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-700 text-white">
              <th className="p-3">Branch</th>
              <th className="p-3">Total Intake</th>
              <th className="p-3">Vacant Seats</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">Computer Engineering</td>
              <td className="p-3">120</td>
              <td className="p-3">18</td>
              <td className="p-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                  Edit
                </button>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-3">Information Technology</td>
              <td className="p-3">60</td>
              <td className="p-3">7</td>
              <td className="p-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                  Edit
                </button>
              </td>
            </tr>

            <tr>
              <td className="p-3">AI & DS</td>
              <td className="p-3">60</td>
              <td className="p-3">12</td>
              <td className="p-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                  Edit
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}