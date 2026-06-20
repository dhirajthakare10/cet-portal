import DashboardLayout from "../../layouts/DashboardLayout";

export default function CreateSpotRound() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Create Spot Round
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Spot Round Name
          </label>

          <input
            type="text"
            placeholder="Spot Round 2026"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Start Date
          </label>

          <input
            type="date"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            End Date
          </label>

          <input
            type="date"
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Eligibility Criteria
          </label>

          <textarea
            rows="4"
            className="w-full border p-3 rounded-lg"
            placeholder="Enter eligibility criteria"
          />
        </div>

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
          Publish Spot Round
        </button>

      </div>
    </DashboardLayout>
  );
}