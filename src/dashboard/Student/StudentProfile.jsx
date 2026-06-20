import DashboardLayout from "../../layouts/DashboardLayout";

export default function StudentProfile() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-6">
        Student Profile
      </h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              className="w-full border p-3 rounded-lg"
              placeholder="Enter Name"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              className="w-full border p-3 rounded-lg"
              placeholder="Enter Email"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Mobile Number
            </label>

            <input
              type="text"
              className="w-full border p-3 rounded-lg"
              placeholder="Enter Mobile Number"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              CET Score
            </label>

            <input
              type="number"
              className="w-full border p-3 rounded-lg"
              placeholder="Enter CET Score"
            />
          </div>
        </div>

        <button className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-lg">
          Save Profile
        </button>
      </div>
    </DashboardLayout>
  );
}