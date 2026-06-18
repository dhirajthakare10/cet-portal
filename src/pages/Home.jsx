import NotificationCard from "../components/layout/cards/Notificationcard";
import CollegeCard from "../components/layout/cards/CollegeCard";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold">
            Virtual CAP Admission Portal
          </h1>

          <p className="text-xl mt-6">
            Engineering & Other Courses Admission Platform
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold">
              Apply Now
            </button>

            <button className="border border-white px-6 py-3 rounded-lg">
              View Colleges
            </button>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="max-w-6xl mx-auto py-10 px-4">
        <h2 className="text-3xl font-bold mb-6">
          Latest Notifications
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          <NotificationCard
            title="CAP Round Registration Started"
            date="15 June 2026"
          />

          <NotificationCard
            title="Document Verification Open"
            date="18 June 2026"
          />

          <NotificationCard
            title="Seat Matrix Published"
            date="20 June 2026"
          />
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="max-w-6xl mx-auto py-10 px-4">
        <h2 className="text-3xl font-bold mb-6">
          Featured Colleges
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          <CollegeCard
            name="COEP"
            city="Pune"
            seats="240"
          />

          <CollegeCard
            name="VJTI"
            city="Mumbai"
            seats="180"
          />

          <CollegeCard
            name="Government College of Engineering"
            city="Pune"
            seats="120"
          />
          <section className="max-w-6xl mx-auto py-10 px-4">
  <h2 className="text-3xl font-bold text-center mb-8">
    Portal Statistics
  </h2>

  <div className="grid md:grid-cols-4 gap-6">
    <div className="bg-blue-600 text-white p-6 rounded-lg text-center">
      <h3 className="text-3xl font-bold">250+</h3>
      <p>Colleges</p>
    </div>

    <div className="bg-green-600 text-white p-6 rounded-lg text-center">
      <h3 className="text-3xl font-bold">500+</h3>
      <p>Programs</p>
    </div>

    <div className="bg-purple-600 text-white p-6 rounded-lg text-center">
      <h3 className="text-3xl font-bold">50,000+</h3>
      <p>Students</p>
    </div>

    <div className="bg-orange-600 text-white p-6 rounded-lg text-center">
      <h3 className="text-3xl font-bold">1,00,000+</h3>
      <p>Seats Available</p>
    </div>
  </div>
</section>
        </div>
      </section>
    </div>
  );
}