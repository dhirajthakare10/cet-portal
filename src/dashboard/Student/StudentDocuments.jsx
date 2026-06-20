import DashboardLayout from "../../layouts/DashboardLayout";

export default function StudentDocuments() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Student Documents
      </h1>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">

        <div>
          <label className="block mb-2 font-medium">
            SSC Marksheet
          </label>
          <input type="file" className="w-full border p-3 rounded-lg" />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            HSC Marksheet
          </label>
          <input type="file" className="w-full border p-3 rounded-lg" />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            CET Scorecard
          </label>
          <input type="file" className="w-full border p-3 rounded-lg" />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Domicile Certificate
          </label>
          <input type="file" className="w-full border p-3 rounded-lg" />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Caste Certificate
          </label>
          <input type="file" className="w-full border p-3 rounded-lg" />
        </div>

        <button className="bg-blue-700 text-white px-6 py-3 rounded-lg">
          Upload Documents
        </button>

      </div>
    </DashboardLayout>
  );
}