export default function InstituteLogin() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
          Institute Login
        </h1>

        <input
          type="email"
          placeholder="Institute Email"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button className="w-full bg-green-700 text-white py-3 rounded-lg">
          Login
        </button>
      </div>
    </div>
  );
}