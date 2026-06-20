import DashboardLayout from "../../layouts/DashboardLayout";

export default function Allotments() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Allotments
      </h1>

      <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-700 text-white">
              <th className="p-3">Student Name</th>
              <th className="p-3">Branch</th>
              <th className="p-3">CET Percentile</th>
              <th className="p-3">Allotment Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">Rahul Patil</td>
              <td className="p-3">Computer Engineering</td>
              <td className="p-3">92.50</td>
              <td className="p-3">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
                  Allotted
                </span>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-3">Priya Sharma</td>
              <td className="p-3">AI & DS</td>
              <td className="p-3">89.10</td>
              <td className="p-3">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
                  Allotted
                </span>
              </td>
            </tr>

            <tr>
              <td className="p-3">Amit More</td>
              <td className="p-3">Information Technology</td>
              <td className="p-3">85.30</td>
              <td className="p-3">
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded">
                  Not Allotted
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}