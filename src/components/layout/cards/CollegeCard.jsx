export default function CollegeCard({ name, city, seats }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-5 border">
      <h3 className="text-xl font-bold text-blue-700">
        {name}
      </h3>

      <p>{city}</p>

      <p>Available Seats: {seats}</p>
    </div>
  );
}