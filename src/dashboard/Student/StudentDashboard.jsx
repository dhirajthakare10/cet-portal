import DashboardLayout from "../../layouts/DashboardLayout";

export default function StudentDashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-6">
        Student Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold">
            Profile Status
          </h3>
          <p className="mt-2">Completed</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold">
            Documents
          </h3>
          <p className="mt-2">3 Uploaded</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold">
            Seat Allotment
          </h3>
          <p className="mt-2">Pending</p>
        </div>
      </div>
    </DashboardLayout>
  );
}