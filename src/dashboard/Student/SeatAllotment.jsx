import DashboardLayout from "../../layouts/DashboardLayout";

export default function SeatAllotment() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Seat Allotment
      </h1>

      <div className="bg-white rounded-xl shadow p-6">
        <div className="border rounded-lg p-6">

          <h2 className="text-2xl font-semibold mb-4">
            Spot Round 2026
          </h2>

          <p className="mb-2">
            <strong>College:</strong> PCCOE Pune
          </p>

          <p className="mb-2">
            <strong>Branch:</strong> AI & DS
          </p>

          <p className="mb-2">
            <strong>Category:</strong> OBC
          </p>

          <p className="mb-2">
            <strong>Status:</strong>
            <span className="text-green-600 font-semibold ml-2">
              Allotted
            </span>
          </p>

        </div>
      </div>
    </DashboardLayout>
  );
}