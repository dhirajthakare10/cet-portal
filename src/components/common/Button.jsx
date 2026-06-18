export default function Button({ text }) {
  return (
    <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800">
      {text}
    </button>
  );
}