import DashboardLayout from "../../layouts/DashboardLayout";

export default function InstituteDashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Institute Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            Vacant Seats
          </h2>
          <p className="text-3xl font-bold text-blue-700 mt-2">
            45
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            Active Spot Rounds
          </h2>
          <p className="text-3xl font-bold text-green-700 mt-2">
            2
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            Applications
          </h2>
          <p className="text-3xl font-bold text-orange-700 mt-2">
            128
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            Seats Filled
          </h2>
          <p className="text-3xl font-bold text-purple-700 mt-2">
            30
          </p>
        </div>

      </div>
    </DashboardLayout>
  );
}