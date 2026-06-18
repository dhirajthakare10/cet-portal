export default function NotificationCard({ title, date }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow border">
      <h3 className="font-semibold text-blue-700">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-2">
        {date}
      </p>
    </div>
  );
}